
import { Link } from 'react-router-dom'

import {
  Utensils,
  Salad,
  Leaf,
  Users,
  MapPin,
  Building2,
  Bike,
  HandHeart,
  ArrowRight,
  Sprout,
  PackageCheck,
  HeartHandshake
} from 'lucide-react'

function CommonDashboard() {

  // Community Statistics
  const statistics = [
    {
      title: 'Meals Rescued',
      value: '12,500+',
      icon: Utensils,
      color: 'bg-green-100 dark:bg-green-950/40',
      iconColor: 'text-green-600 dark:text-green-400',
      description: 'Meals saved from waste',
    },
    {
      title: 'Food Rescued',
      value: '5,200 kg',
      icon: Salad,
      color: 'bg-orange-100 dark:bg-orange-950/40',
      iconColor: 'text-orange-600 dark:text-orange-400',
      description: 'Surplus food redistributed',
    },
    {
      title: 'CO₂ Avoided',
      value: '3,800 kg',
      icon: Leaf,
      color: 'bg-emerald-100 dark:bg-emerald-950/40',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      description: 'Estimated emissions avoided',
    },
    {
      title: 'Community Members',
      value: '850+',
      icon: Users,
      color: 'bg-blue-100 dark:bg-blue-950/40',
      iconColor: 'text-blue-600 dark:text-blue-400',
      description: 'People making a difference',
    },
  ]

  // Common Card Styling
  const cardStyle = `
    bg-[#FFFCF5] dark:bg-[#202923]
    border border-[#E8DDC9] dark:border-[#3D4A40]
    rounded-2xl shadow-sm
    transition-colors duration-300
  `

  const headingStyle = 'text-[#237A45] dark:text-[#A5D6A7]'

  const descriptionStyle = 'text-[#7A756A] dark:text-[#A8B5A9]'

  return (

    <div className="
      space-y-8
      bg-[#F3EBDD] dark:bg-[#171D19]
      transition-colors duration-300
    ">

      {/* =================================
          WELCOME SECTION
      ================================= */}

      <section>

        <p className={`text-sm ${descriptionStyle}`}>
          Overview / Community Dashboard
        </p>

        <div className="flex items-center gap-3 mt-3">

          <h1 className={`
            text-3xl sm:text-4xl
            font-extrabold tracking-tight
            ${headingStyle}
          `}>
            Welcome to ResQMeal!
          </h1>

          <Sprout
            size={30}
            className="text-[#237A45] dark:text-[#A5D6A7] shrink-0"
          />

        </div>

        <p className={`
          mt-3 max-w-2xl leading-relaxed
          ${descriptionStyle}
        `}>
          Together, we can rescue surplus food, support communities
          and create a world where good food never goes to waste.
        </p>

      </section>


      {/* =================================
          COMMUNITY STATISTICS
      ================================= */}

      <section>

        <div className="
          flex flex-wrap justify-between
          items-center gap-2 mb-5
        ">

          <h2 className={`text-xl font-bold ${headingStyle}`}>
            Our Community Impact
          </h2>

          <span className={`text-sm ${descriptionStyle}`}>
            Platform Overview
          </span>

        </div>


        {/* Statistics Cards */}

        <div className="
          grid grid-cols-1 sm:grid-cols-2
          xl:grid-cols-4 gap-5
        ">

          {statistics.map((item) => {

            const Icon = item.icon

            return (

              <div
                key={item.title}
                className={`${cardStyle} p-6 hover:shadow-md`}
              >

                {/* Icon */}
                <div className={`
                  w-12 h-12 rounded-xl
                  flex items-center justify-center
                  mb-5 ${item.color}
                `}>

                  <Icon
                    size={24}
                    strokeWidth={1.8}
                    className={item.iconColor}
                  />

                </div>

                {/* Title */}
                <p className={`text-sm font-medium ${descriptionStyle}`}>
                  {item.title}
                </p>

                {/* Value */}
                <h3 className={`
                  text-2xl font-extrabold
                  mt-2 ${headingStyle}
                `}>
                  {item.value}
                </h3>

                {/* Description */}
                <p className={`text-xs mt-2 ${descriptionStyle}`}>
                  {item.description}
                </p>

              </div>

            )

          })}

        </div>

      </section>


      {/* =================================
          EXPLORE RESQMEAL
      ================================= */}

      <section>

        <h2 className={`text-xl font-bold mb-5 ${headingStyle}`}>
          Explore ResQMeal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


          {/* Explore Food */}

          <div className={`${cardStyle} p-7`}>

            <div className="
              w-14 h-14 rounded-2xl
              bg-orange-100 dark:bg-orange-950/40
              flex items-center justify-center mb-5
            ">

              <Utensils
                size={28}
                className="text-orange-600 dark:text-orange-400"
              />

            </div>

            <h3 className={`text-xl font-bold ${headingStyle}`}>
              Explore Food Donations
            </h3>

            <p className={`
              text-sm mt-3 leading-relaxed
              ${descriptionStyle}
            `}>
              Discover surplus food shared by donors and help
              connect it with communities that need it.
            </p>

            <Link
              to="/dashboard/food"
              className={`
                inline-flex items-center gap-2
                mt-5 font-semibold text-sm
                ${headingStyle} hover:gap-3 transition-all
              `}
            >
              Explore Listings
              <ArrowRight size={17} />
            </Link>

          </div>


          {/* Nearby Food */}

          <div className={`${cardStyle} p-7`}>

            <div className="
              w-14 h-14 rounded-2xl
              bg-blue-100 dark:bg-blue-950/40
              flex items-center justify-center mb-5
            ">

              <MapPin
                size={28}
                className="text-blue-600 dark:text-blue-400"
              />

            </div>

            <h3 className={`text-xl font-bold ${headingStyle}`}>
              Find Food Nearby
            </h3>

            <p className={`
              text-sm mt-3 leading-relaxed
              ${descriptionStyle}
            `}>
              Explore nearby food donations and discover
              opportunities to reduce food waste.
            </p>

            <Link
              to="/dashboard/map"
              className={`
                inline-flex items-center gap-2
                mt-5 font-semibold text-sm
                ${headingStyle} hover:gap-3 transition-all
              `}
            >
              Explore Map
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>


      {/* =================================
          HOW RESQMEAL WORKS
      ================================= */}

      <section className="
        bg-[#E8F0E8] dark:bg-[#293A30]
        border border-[#D5E3D5] dark:border-[#3D4A40]
        rounded-2xl p-7 sm:p-9
        transition-colors duration-300
      ">

        <h2 className={`
          text-2xl font-bold text-center
          ${headingStyle}
        `}>
          How ResQMeal Works
        </h2>

        <p className={`
          text-center text-sm mt-2 mb-8
          ${descriptionStyle}
        `}>
          Three simple steps to rescue surplus food.
        </p>


        <div className="
          grid grid-cols-1 sm:grid-cols-3
          gap-8 text-center
        ">


          {/* Step 1: Donate */}

          <div>

            <div className="
              w-16 h-16 rounded-2xl
              bg-green-100 dark:bg-green-950/40
              flex items-center justify-center
              mx-auto mb-4
            ">

              <PackageCheck
                size={30}
                className="text-green-600 dark:text-green-400"
              />

            </div>

            <h3 className={`font-bold ${headingStyle}`}>
              1. Donate
            </h3>

            <p className={`
              text-sm mt-2
              text-[#625E54] dark:text-[#E0E6DF]
            `}>
              Donors share their surplus food.
            </p>

          </div>


          {/* Step 2: Connect */}

          <div>

            <div className="
              w-16 h-16 rounded-2xl
              bg-blue-100 dark:bg-blue-950/40
              flex items-center justify-center
              mx-auto mb-4
            ">

              <Building2
                size={30}
                className="text-blue-600 dark:text-blue-400"
              />

            </div>

            <h3 className={`font-bold ${headingStyle}`}>
              2. Connect
            </h3>

            <p className={`
              text-sm mt-2
              text-[#625E54] dark:text-[#E0E6DF]
            `}>
              NGOs find and claim available food.
            </p>

          </div>


          {/* Step 3: Deliver */}

          <div>

            <div className="
              w-16 h-16 rounded-2xl
              bg-orange-100 dark:bg-orange-950/40
              flex items-center justify-center
              mx-auto mb-4
            ">

              <Bike
                size={30}
                className="text-orange-600 dark:text-orange-400"
              />

            </div>

            <h3 className={`font-bold ${headingStyle}`}>
              3. Deliver
            </h3>

            <p className={`
              text-sm mt-2
              text-[#625E54] dark:text-[#E0E6DF]
            `}>
              Volunteers deliver food to those in need.
            </p>

          </div>

        </div>

      </section>


      {/* =================================
          MY WORKSPACE CTA
      ================================= */}

      <section className="
        bg-[#237A45] dark:bg-[#1D4930]
        border border-[#237A45] dark:border-[#3D7650]
        rounded-2xl p-7 sm:p-9 text-white
        transition-colors duration-300
      ">

        <div className="
          flex flex-col sm:flex-row
          justify-between items-center gap-5
        ">

          <div>

            <div className="flex items-center gap-2">

              <HeartHandshake size={25} />

              <h2 className="text-2xl font-bold">
                Ready to Make a Difference?
              </h2>

            </div>

            <p className="text-green-100 mt-2 text-sm">
              Visit your personal workspace to access your role-specific features.
            </p>

          </div>


          <Link
            to="/dashboard/my-workspace"
            className="
              inline-flex items-center gap-2
              bg-white text-[#237A45]
              px-6 py-3 rounded-xl font-semibold
              hover:bg-[#F3EBDD]
              transition whitespace-nowrap
            "
          >
            My Workspace
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>


      {/* =================================
          FOOTER
      ================================= */}

      <footer className={`
        flex items-center justify-center gap-2
        text-center text-sm py-4
        ${descriptionStyle}
      `}>

        <Sprout size={17} />

        ResQMeal – Food for everyone. Waste for no one.

      </footer>

    </div>
  )
}

export default CommonDashboard
