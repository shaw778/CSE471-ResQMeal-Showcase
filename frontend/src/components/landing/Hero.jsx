
import { Link } from 'react-router-dom'

import {
  Utensils,
  MapPin,
  Clock,
  Check,
  CircleDot,
  Circle,
  PackageCheck,
  HandHeart,
  ArrowRight
} from 'lucide-react'

function Hero() {
  return (
    <section className="
      w-full max-w-full overflow-hidden
      bg-[#F3EBDD] dark:bg-[#171D19]
      transition-colors duration-300
    ">

      <div className="
        w-full max-w-7xl mx-auto
        px-5 sm:px-8
        py-12 sm:py-16 lg:py-20
      ">

        <div className="
          grid grid-cols-1
          lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]
          gap-10 lg:gap-10 xl:gap-16
          items-center
        ">

          {/* LEFT: HERO CONTENT */}

          <div className="min-w-0 w-full">

            {/* Label */}
            <span className="
              inline-flex items-center gap-2
              max-w-full
              bg-[#E1E9D9] dark:bg-[#293A30]
              text-[#237A45] dark:text-[#A5D6A7]
              px-3 py-2 rounded-full
              text-xs sm:text-sm font-semibold
              mb-6
            ">

              <HandHeart size={16} className="shrink-0" />

              <span>Smart Surplus Food Rescue Network</span>

            </span>


            {/* Main Heading */}
            <h1 className="
              w-full max-w-full
              text-[clamp(2.25rem,6vw,3.5rem)]
              font-extrabold tracking-tight
              text-[#211F1B] dark:text-[#F0F3EE]
              leading-[1.08]
              break-words
            ">

              <span className="block">
                Rescue surplus food.
              </span>

              <span className="
                block
                text-[#237A45] dark:text-[#A5D6A7]
              ">
                Feed people nearby.
              </span>

            </h1>


            {/* Description */}
            <p className="
              text-[#7A756A] dark:text-[#A8B5A9]
              text-base sm:text-lg
              leading-relaxed
              mt-5 sm:mt-6
              max-w-xl
            ">
              Together, we can rescue surplus food, support
              communities and create a world where good food
              never goes to waste.
            </p>


            {/* Action Buttons */}
            <div className="
              flex flex-wrap items-center
              gap-3 mt-7 sm:mt-8
            ">

              <Link
                to="/register"
                className="
                  inline-flex items-center justify-center gap-2
                  bg-[#237A45] hover:bg-[#195D34]
                  text-white px-5 sm:px-6 py-3.5
                  rounded-xl font-semibold
                  text-sm sm:text-base
                  transition-all duration-300
                  shadow-sm hover:shadow-md
                "
              >
                Join ResQMeal
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/login"
                className="
                  inline-flex items-center justify-center
                  bg-[#FFFCF5] dark:bg-[#293A30]
                  border border-[#DED3BF] dark:border-[#3D4A40]
                  text-[#37332D] dark:text-[#E0E6DF]
                  px-5 sm:px-6 py-3.5 rounded-xl
                  font-semibold text-sm sm:text-base
                  hover:shadow-sm
                  transition-all duration-300
                "
              >
                Log in
              </Link>

            </div>


            {/* Trust Points */}
            <div className="
              grid grid-cols-1 sm:grid-cols-2
              gap-x-5 gap-y-3
              mt-7 sm:mt-8
              text-sm
              text-[#625E54] dark:text-[#A8B5A9]
            ">

              <div className="flex items-center gap-2">
                <Check
                  size={17}
                  className="text-[#237A45] dark:text-[#A5D6A7] shrink-0"
                  strokeWidth={2.5}
                />
                Admin-verified NGOs
              </div>

              <div className="flex items-center gap-2">
                <Check
                  size={17}
                  className="text-[#237A45] dark:text-[#A5D6A7] shrink-0"
                  strokeWidth={2.5}
                />
                Food safety guidelines
              </div>

              <div className="flex items-center gap-2 sm:col-span-2">
                <Check
                  size={17}
                  className="text-[#237A45] dark:text-[#A5D6A7] shrink-0"
                  strokeWidth={2.5}
                />
                For donors, NGOs and volunteers
              </div>

            </div>

          </div>


          {/* RIGHT: FOOD TRACKING CARD */}

          <div className="
            relative min-w-0 w-full
            max-w-lg mx-auto
            pb-8
          ">

            <div className="
              w-full min-w-0
              bg-[#FFFCF5] dark:bg-[#202923]
              border border-[#E8DDC9] dark:border-[#3D4A40]
              rounded-3xl shadow-xl
              p-4 sm:p-6 lg:p-7
              transition-colors duration-300
            ">


              {/* Card Header */}
              <div className="
                flex items-center justify-between
                gap-3 mb-5 sm:mb-6
              ">

                <span className="
                  text-xs font-semibold tracking-wide
                  text-[#A49A87] dark:text-[#A8B5A9]
                ">
                  EXAMPLE LISTING
                </span>

                <span className="
                  bg-[#FFF0C2] dark:bg-[#59491F]
                  text-[#A66B00] dark:text-[#FFD875]
                  text-xs font-semibold
                  px-3 py-1.5 rounded-full
                  whitespace-nowrap
                ">
                  On the way
                </span>

              </div>


              {/* Food Details */}
              <div className="
                flex items-center gap-3 sm:gap-4
                mb-5 sm:mb-6 min-w-0
              ">

                <div className="
                  w-12 h-12 sm:w-14 sm:h-14
                  rounded-xl shrink-0
                  bg-[#E8F0E8] dark:bg-[#293A30]
                  flex items-center justify-center
                  text-[#237A45] dark:text-[#A5D6A7]
                ">
                  <Utensils size={25} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">

                  <h3 className="
                    font-bold text-base sm:text-lg
                    text-[#37332D] dark:text-[#E0E6DF]
                  ">
                    Chicken biryani
                  </h3>

                  <p className="
                    text-xs sm:text-sm
                    text-[#8B8170] dark:text-[#A8B5A9]
                  ">
                    40 servings · cooked today
                  </p>

                </div>

              </div>


              {/* Pickup Information */}
              <div className="
                grid grid-cols-1 sm:grid-cols-2
                gap-3 mb-5 sm:mb-6
              ">

                {/* Pickup Area */}
                <div className="
                  min-w-0
                  bg-[#F7F5F0] dark:bg-[#293A30]
                  rounded-xl p-3
                ">

                  <div className="flex items-center gap-1.5 mb-1">

                    <MapPin
                      size={14}
                      className="text-[#237A45] dark:text-[#A5D6A7] shrink-0"
                    />

                    <p className="
                      text-xs text-[#A49A87] dark:text-[#A8B5A9]
                    ">
                      Pickup area
                    </p>

                  </div>

                  <p className="
                    text-sm font-semibold
                    text-[#37332D] dark:text-[#E0E6DF]
                    break-words
                  ">
                    Dhanmondi, Dhaka
                  </p>

                </div>


                {/* Pickup Time */}
                <div className="
                  min-w-0
                  bg-[#F7F5F0] dark:bg-[#293A30]
                  rounded-xl p-3
                ">

                  <div className="flex items-center gap-1.5 mb-1">

                    <Clock
                      size={14}
                      className="text-[#237A45] dark:text-[#A5D6A7] shrink-0"
                    />

                    <p className="
                      text-xs text-[#A49A87] dark:text-[#A8B5A9]
                    ">
                      Pick up by
                    </p>

                  </div>

                  <p className="
                    text-sm font-semibold
                    text-[#37332D] dark:text-[#E0E6DF]
                  ">
                    9:00 PM today
                  </p>

                </div>

              </div>


              {/* DELIVERY TIMELINE */}

              <div className="space-y-4 sm:space-y-5">

                {/* Step 1 */}
                <div className="flex items-center gap-3 min-w-0">

                  <span className="
                    w-6 h-6 rounded-full shrink-0
                    bg-[#237A45] text-white
                    flex items-center justify-center
                  ">
                    <Check size={14} strokeWidth={3} />
                  </span>

                  <span className="
                    text-sm font-medium
                    text-[#37332D] dark:text-[#E0E6DF]
                    flex-1 min-w-0
                  ">
                    Posted by donor
                  </span>

                  <span className="
                    text-xs text-[#A49A87] dark:text-[#A8B5A9]
                    whitespace-nowrap
                  ">
                    6:10 PM
                  </span>

                </div>


                {/* Step 2 */}
                <div className="flex items-center gap-3 min-w-0">

                  <span className="
                    w-6 h-6 rounded-full shrink-0
                    bg-[#237A45] text-white
                    flex items-center justify-center
                  ">
                    <Check size={14} strokeWidth={3} />
                  </span>

                  <span className="
                    text-sm font-medium
                    text-[#37332D] dark:text-[#E0E6DF]
                    flex-1 min-w-0
                  ">
                    Claimed by Hope Kitchen NGO
                  </span>

                  <span className="
                    text-xs text-[#A49A87] dark:text-[#A8B5A9]
                    whitespace-nowrap
                  ">
                    6:25 PM
                  </span>

                </div>


                {/* Step 3 */}
                <div className="flex items-center gap-3 min-w-0">

                  <span className="
                    w-6 h-6 rounded-full shrink-0
                    border-2 border-[#237A45]
                    flex items-center justify-center
                  ">
                    <CircleDot
                      size={15}
                      className="text-[#237A45] dark:text-[#A5D6A7]"
                    />
                  </span>

                  <span className="
                    text-sm font-semibold
                    text-[#237A45] dark:text-[#A5D6A7]
                    flex-1 min-w-0
                  ">
                    Volunteer on the way
                  </span>

                  <span className="
                    text-xs text-[#A49A87] dark:text-[#A8B5A9]
                    whitespace-nowrap
                  ">
                    Now
                  </span>

                </div>


                {/* Step 4 */}
                <div className="
                  flex items-center gap-3
                  opacity-50 min-w-0
                ">

                  <Circle
                    size={24}
                    className="text-[#A49A87] shrink-0"
                  />

                  <span className="
                    text-sm text-[#8B8170] dark:text-[#A8B5A9]
                    flex-1
                  ">
                    Delivered
                  </span>

                </div>

              </div>

            </div>


            {/* Floating Badge */}
            <div className="
              absolute -bottom-1 left-1/2
              -translate-x-1/2
              sm:left-4 sm:translate-x-0
              bg-[#237A45] text-white
              px-4 sm:px-5 py-3
              rounded-xl shadow-lg
              text-xs sm:text-sm font-semibold
              whitespace-nowrap
              flex items-center gap-2
            ">

              <PackageCheck size={18} />

              40 meals on their way

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero
