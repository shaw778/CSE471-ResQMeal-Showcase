
import { Link } from 'react-router-dom'

function CommonDashboard() {

  const statistics = [
    {
      title: 'Meals Rescued',
      value: '12,500+',
      icon: '🍱',
      description: 'Meals saved from waste',
    },
    {
      title: 'Food Rescued',
      value: '5,200 kg',
      icon: '🥗',
      description: 'Surplus food redistributed',
    },
    {
      title: 'CO₂ Avoided',
      value: '3,800 kg',
      icon: '🌍',
      description: 'Estimated emissions avoided',
    },
    {
      title: 'Community Members',
      value: '850+',
      icon: '🤝',
      description: 'People making a difference',
    },
  ]

  const cardStyle = `
    bg-[#FFFCF5] dark:bg-[#202923]
    border border-[#E8DDC9] dark:border-[#3D4A40]
    rounded-2xl shadow-sm
    transition-colors duration-300
  `

  const headingStyle = 'text-[#237A45] dark:text-[#A5D6A7]'

  const descriptionStyle = 'text-[#7A756A] dark:text-[#A8B5A9]'

  return (

    <div className="space-y-8 bg-[#F3EBDD] dark:bg-[#171D19] transition-colors duration-300">

      {/* Welcome Section */}
      <section>

        <p className={`text-sm ${descriptionStyle}`}>
          Overview / Community Dashboard
        </p>

        <h1 className={`text-3xl sm:text-4xl font-bold mt-3 ${headingStyle}`}>
          Welcome to ResQMeal! 🌱
        </h1>

        <p className={`mt-3 max-w-2xl leading-relaxed ${descriptionStyle}`}>
          Together, we can rescue surplus food, support communities
          and create a world where good food never goes to waste.
        </p>

      </section>


      {/* Community Impact */}
      <section>

        <div className="flex flex-wrap justify-between items-center gap-2 mb-5">

          <h2 className={`text-xl font-bold ${headingStyle}`}>
            Our Community Impact
          </h2>

          <span className={`text-sm ${descriptionStyle}`}>
            Platform Overview
          </span>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {statistics.map((item) => (

            <div key={item.title} className={`${cardStyle} p-6`}>

              <div className="text-3xl mb-4">
                {item.icon}
              </div>

              <p className={`text-sm ${descriptionStyle}`}>
                {item.title}
              </p>

              <h3 className={`text-2xl font-bold mt-2 ${headingStyle}`}>
                {item.value}
              </h3>

              <p className={`text-xs mt-2 ${descriptionStyle}`}>
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* Explore ResQMeal */}
      <section>

        <h2 className={`text-xl font-bold mb-5 ${headingStyle}`}>
          Explore ResQMeal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Explore Food */}
          <div className={`${cardStyle} p-7`}>

            <div className="text-4xl mb-4">🍲</div>

            <h3 className={`text-xl font-bold ${headingStyle}`}>
              Explore Food Donations
            </h3>

            <p className={`text-sm mt-3 leading-relaxed ${descriptionStyle}`}>
              Discover surplus food shared by donors and help
              connect it with communities that need it.
            </p>

            <Link
              to="/dashboard/food"
              className={`inline-block mt-5 font-semibold hover:underline ${headingStyle}`}
            >
              Explore Listings →
            </Link>

          </div>


          {/* Find Nearby Food */}
          <div className={`${cardStyle} p-7`}>

            <div className="text-4xl mb-4">📍</div>

            <h3 className={`text-xl font-bold ${headingStyle}`}>
              Find Food Nearby
            </h3>

            <p className={`text-sm mt-3 leading-relaxed ${descriptionStyle}`}>
              Explore nearby food donations and discover
              opportunities to reduce food waste.
            </p>

            <Link
              to="/dashboard/map"
              className={`inline-block mt-5 font-semibold hover:underline ${headingStyle}`}
            >
              Explore Map →
            </Link>

          </div>

        </div>

      </section>


      {/* How ResQMeal Works */}
      <section className="
        bg-[#E8F0E8] dark:bg-[#293A30]
        border border-[#D5E3D5] dark:border-[#3D4A40]
        rounded-2xl p-7 sm:p-9
        transition-colors duration-300
      ">

        <h2 className={`text-2xl font-bold text-center ${headingStyle}`}>
          How ResQMeal Works
        </h2>

        <p className={`text-center text-sm mt-2 mb-8 ${descriptionStyle}`}>
          Three simple steps to rescue surplus food.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

          <div>
            <div className="text-4xl mb-3">🍱</div>

            <h3 className={`font-bold ${headingStyle}`}>
              1. Donate
            </h3>

            <p className="text-sm text-[#625E54] dark:text-[#E0E6DF] mt-2">
              Donors share their surplus food.
            </p>
          </div>

          <div>
            <div className="text-4xl mb-3">🏢</div>

            <h3 className={`font-bold ${headingStyle}`}>
              2. Connect
            </h3>

            <p className="text-sm text-[#625E54] dark:text-[#E0E6DF] mt-2">
              NGOs find and claim available food.
            </p>
          </div>

          <div>
            <div className="text-4xl mb-3">🚴</div>

            <h3 className={`font-bold ${headingStyle}`}>
              3. Deliver
            </h3>

            <p className="text-sm text-[#625E54] dark:text-[#E0E6DF] mt-2">
              Volunteers deliver food to those in need.
            </p>
          </div>

        </div>

      </section>


      {/* My Workspace */}
      <section className="
        bg-[#237A45] dark:bg-[#1D4930]
        border border-[#237A45] dark:border-[#3D7650]
        rounded-2xl p-7 sm:p-9 text-white
        transition-colors duration-300
      ">

        <div className="flex flex-col sm:flex-row justify-between items-center gap-5">

          <div>

            <h2 className="text-2xl font-bold">
              Ready to Make a Difference?
            </h2>

            <p className="text-green-100 mt-2 text-sm">
              Visit your personal workspace to access your role-specific features.
            </p>

          </div>

          <Link
            to="/dashboard/my-workspace"
            className="
              bg-white text-[#237A45]
              px-6 py-3 rounded-xl font-semibold
              hover:bg-[#F3EBDD]
              transition whitespace-nowrap
            "
          >
            My Workspace →
          </Link>

        </div>

      </section>


      {/* Footer */}
      <footer className={`text-center text-sm py-4 ${descriptionStyle}`}>
        ResQMeal – Food for everyone. Waste for no one. 🌱
      </footer>

    </div>
  )
}

export default CommonDashboard

