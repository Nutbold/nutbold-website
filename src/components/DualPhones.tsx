import { HomeScreen, QuoteScreen } from '@/components/device/screens'

export function DualPhones() {
  return (
    <div className="relative mx-auto h-[380px] w-full max-w-[300px] sm:h-[460px] sm:max-w-[380px] lg:h-[520px] lg:max-w-[440px]">
      <div className="absolute left-0 top-10 w-[54%] origin-top -rotate-[8deg] sm:top-12">
        <QuoteScreen />
      </div>
      <div className="absolute right-0 top-0 z-10 w-[62%] sm:w-[60%]">
        <HomeScreen />
      </div>
    </div>
  )
}
