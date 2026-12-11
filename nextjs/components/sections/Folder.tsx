import FolderSet from '@/components/ui/FolderSet';

/** folder: what is in the client folder: four tabs (Tree, Records, Maps, Story), each with a photo, text and two points */
export default function Folder() {
  return (
    <section id="folder" data-8b-section="folder" aria-labelledby="folder-title">
      <div className="folder__sheet l-sheet m-surface-2">
        <h2 className="folder__title m-text-2" id="folder-title">Inside every folder</h2>
        <p className="folder__lead m-text-5">A cloth-bound folder in four divided parts, posted to you or handed over in York. Everything in it also comes as a digital copy for the cousins.</p>
        <FolderSet />
        {" "}
        <span className="folder__ghost m-ghost-2" aria-hidden="true" data-8b-motion="press">Folder</span>
      </div>
    </section>
  );
}
