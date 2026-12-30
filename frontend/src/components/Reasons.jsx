import { LuMonitorPlay } from "react-icons/lu";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { GiWatchtower } from "react-icons/gi";
import { RiStarSmileLine } from "react-icons/ri";

function Reasons() {
  const reasons = [
    {
      title: "Enjoy on your TV",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <LuMonitorPlay />,
    },
    {
      title: "Download your shows to watch offline",
      detail:
        "Save your favourites easily and always have something to watch on the go.",
      icon: <FaCloudDownloadAlt />,
    },
    {
      title: "Watch everywhere",
      detail:
        "Stream unlimited movies and shows on your phone, tablet, laptop and TV.",
      icon: <GiWatchtower />,
    },
    {
      title: "Create profiles for children",
      detail:
        "Send kids on adventures with their favourite characters in a space made just for them.",
      icon: <RiStarSmileLine />,
    },
  ];

  return (
    <section className="mt-5 pb-4">
      <div className="font-bold text-2xl mb-5">More reasons to join</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="min-h-[260px] rounded-2xl p-6 bg-gradient-to-b from-blue-950/90 to-gray-900 relative overflow-hidden"
          >
            <div className="font-bold text-xl">{reason.title}</div>
            <div className="py-4 text-gray-300 text-sm leading-relaxed">
              {reason.detail}
            </div>
            <div className="text-6xl right-5 bottom-5 absolute opacity-70 text-purple-300">
              {reason.icon}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reasons;
