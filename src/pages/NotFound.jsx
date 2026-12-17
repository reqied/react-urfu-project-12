import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
function NotFoundPage() {
  const { t } = useTranslation();
    return (
        <div>
            <h1>{t('common.code')}</h1>
            <p>{t('common.missing')}</p>
            <Link to={"/"}>{t('common.home')}</Link>
        </div>
    )
}

export default NotFoundPage;