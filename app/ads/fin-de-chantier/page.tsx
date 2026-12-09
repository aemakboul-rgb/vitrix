import { AdsLanding } from "../landing";
import { adsMetadata, works } from "../content";

export const metadata = adsMetadata(works);
export default function Page() { return <AdsLanding page={works} />; }
