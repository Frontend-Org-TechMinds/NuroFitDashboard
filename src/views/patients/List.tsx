import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { PatientsProvider, PatientsContext } from 'src/context/patientContext';
import { PatientsTable } from 'src/components/patients/PatientsTable';
import { PatientFilters } from 'src/components/patients/PatientFilters';
import type { Patient } from 'src/types/patient';

function PatientsListInner() {
  const { t } = useTranslation();
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error('PatientsListInner must be used within PatientsProvider');
  const { patients, loading, error, deletePatient } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | Patient['type']>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | Patient['status']>('all');

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('patients.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('patients.list.title')} items={BCrumb} />
      <TitleCard title={t('patients.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <PatientFilters
              globalFilter={globalFilter}
              onGlobalFilterChange={setGlobalFilter}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
            <Button asChild>
              <Link to="/reception/patients/create">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('patients.list.addPatient')}
              </Link>
            </Button>
          </div>

          {error && (
            <div className="p-4 border border-ld rounded-md text-error">
              {t('common.table.loading')}
            </div>
          )}

          <div className="text-bodytext border rounded-md border-ld overflow-hidden">
            {loading ? (
              <div className="py-8 text-center text-bodytext">
                {t('common.table.loading')}
              </div>
            ) : (
              <PatientsTable
                patients={patients}
                typeFilter={typeFilter}
                onTypeFilterChange={setTypeFilter}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onDelete={deletePatient}
              />
            )}
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function PatientsList() {
  return (
    <PatientsProvider>
      <PatientsListInner />
    </PatientsProvider>
  );
}
