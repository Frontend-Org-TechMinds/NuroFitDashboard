import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { PatientsProvider, PatientsContext } from 'src/context/patientContext';
import type { Patient } from 'src/types/patient';

function DailyCasesInner() {
  const { t } = useTranslation();
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error('DailyCasesInner must be used within PatientsProvider');
  const { patients, loading, error } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');

  const inTreatment = patients.filter((p) => p.status === 'in_treatment');
  const filtered = globalFilter
    ? inTreatment.filter(
        (p) =>
          p.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
          p.phone.includes(globalFilter)
      )
    : inTreatment;

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('sidebar.doctor') },
    { title: t('doctor.dailyCases.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('doctor.dailyCases.title')} items={BCrumb} />
      <TitleCard title={t('doctor.dailyCases.title')}>
        <div className="flex flex-col gap-4">
          <p className="text-bodytext text-sm">{t('doctor.dailyCases.subtitle')}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Input
              placeholder={t('patients.list.searchPlaceholder')}
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="max-w-xs h-9"
            />
          </div>
          {error && (
            <div className="p-4 border border-ld rounded-md text-error">
              {t('common.table.loading')}
            </div>
          )}
          {loading ? (
            <div className="py-8 text-center text-bodytext">{t('common.table.loading')}</div>
          ) : filtered.length === 0 ? (
            <p className="text-bodytext py-6">{t('doctor.dailyCases.noCases')}</p>
          ) : (
            <div className="border rounded-md border-ld overflow-hidden">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-ld bg-muted/30">
                    <th className="text-left font-semibold px-4 py-3">{t('patients.table.name')}</th>
                    <th className="text-left font-semibold px-4 py-3">{t('patients.table.type')}</th>
                    <th className="text-left font-semibold px-4 py-3">{t('patients.table.phone')}</th>
                    <th className="text-left font-semibold px-4 py-3">{t('patients.table.status')}</th>
                    <th className="text-left font-semibold px-4 py-3">{t('common.actions.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border dark:divide-darkborder">
                  {filtered.map((p: Patient) => (
                    <tr key={p.id}>
                      <td className="py-2 px-4 font-medium">{p.name}</td>
                      <td className="py-2 px-4 text-bodytext">
                        {p.type === 'external' ? t('patients.list.typeExternal') : t('patients.list.typeInternal')}
                      </td>
                      <td className="py-2 px-4">{p.phone}</td>
                      <td className="py-2 px-4">{p.status === 'in_treatment' ? t('patients.list.statusInTreatment') : t('patients.list.statusCompleted')}</td>
                      <td className="py-2 px-4">
                        <Button asChild variant="outline" size="sm">
                          <Link to={`/doctor/patients/${p.id}`}>
                            <Icon icon="solar:document-text-line-duotone" className="mr-1" />
                            {t('doctor.dailyCases.viewPatient')}
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </TitleCard>
    </>
  );
}

export default function DailyCases() {
  return (
    <PatientsProvider>
      <DailyCasesInner />
    </PatientsProvider>
  );
}
