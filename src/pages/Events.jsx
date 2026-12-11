import EventsHero from "../components/events/EventsHero";
import EventPlatforms from "../components/events/EventPlatforms";
import MediaAdvertising from "../components/events/MediaAdvertising";
import Partnerships from "../components/events/Partnerships";
import EventsCTA from "../components/events/EventsCTA";

export default function Events() {
  return (
    <main className="bg-white min-h-screen text-slate-900">
      <EventsHero />
      
      <MediaAdvertising />

      <EventPlatforms />


      <Partnerships />

      <EventsCTA />
    </main>
  );
}
