import Link from "next/link";
import { Shell, useLocale } from "../components/Shell";
export default function ErrorPage({statusCode}) {
  const {lang,t}=useLocale();
  const title=statusCode===404?t("Page not found","பக்கம் கிடைக்கவில்லை"):t("Unable to open this page","இந்தப் பக்கத்தைத் திறக்க முடியவில்லை");
  return <Shell title={title}><main className="wrap collection"><h1>{title}</h1><Link className="back" href={lang==="ta"?"/layouts?lang=ta":"/layouts"}>← {t("Browse available layouts","கிடைக்கும் மனைப்பிரிவுகள்")}</Link></main></Shell>;
}
ErrorPage.getInitialProps = ({res,err}) => ({statusCode:res?.statusCode || err?.statusCode || 500});
