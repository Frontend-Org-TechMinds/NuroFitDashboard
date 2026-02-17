import ApiKeysPage from "src/components/theme-pages/api-keys/ApiKeys";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
    {
        to: "/",
        title: "Home",
    },
    {
        title: "ApiKeys",
    },
];
const ApiKeys = () => {
    return (
        <>
            <BreadcrumbComp title="ApiKeys" items={BCrumb} />
            <ApiKeysPage />
        </>
    );
};

export default ApiKeys;
