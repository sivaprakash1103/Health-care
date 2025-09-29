import Searchbar from './Searchbar'
import Anatamy from './Anatamy'
import ActivityGraph from './ActivityGraph'
import Schedule from './Shedule'
import AnatomyHighlight from './AnatomyHighlights'

export default function MainContent() {
  return (
    <>
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto mb-3">
        <Searchbar />
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 ps-2 sm:ps-4">Dashboard</h2>

        {/* Anatomy Section */}
        <div className="flex flex-col lg:flex-row gap-4">
          <AnatomyHighlight />
          <Anatamy />
        </div>

        {/* Schedule Section */}
        <div className="mt-6">
          <Schedule />
        </div>

        {/* Activity Graph */}
        <div className="mt-6">
          <ActivityGraph />
        </div>
      </div>
    </>
  );
}