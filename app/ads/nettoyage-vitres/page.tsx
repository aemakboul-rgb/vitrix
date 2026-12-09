import { AdsLanding } from "../landing";
import { adsMetadata, glass } from "../content";

export const metadata = adsMetadata(glass);
export default function Page() { return <AdsLanding page={glass} />; }
