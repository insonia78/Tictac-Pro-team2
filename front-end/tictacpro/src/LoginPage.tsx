import loginIcon from './assets/TikTacProLoginIcon1.png'
import './App.css'

function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col bg-[#1E1E1E] font-[Roboto,sans-serif] text-white">
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="flex w-full max-w-[504px] flex-col items-center gap-6 sm:gap-8">
          <p className="text-4xl font-bold sm:text-5xl">LOGIN</p>

          <div className="flex w-full flex-col items-center gap-3">
            <p className="text-3xl font-bold sm:text-5xl">USERNAME</p>
            <div className="h-16 w-full rounded-full bg-[#D9D9D9] sm:h-24" />
          </div>

          <div className="flex w-full flex-col items-center gap-3">
            <p className="text-3xl font-bold sm:text-5xl">PASSWORD</p>
            <div className="h-16 w-full rounded-full bg-[#D9D9D9] sm:h-24" />
          </div>

          <button
            type="button"
            className="flex w-full max-w-[440px] items-center justify-center gap-4 rounded-full bg-[#5663C7] px-6 py-3 text-3xl font-bold sm:gap-6 sm:px-8 sm:text-5xl"
          >
            <span>LOGIN</span>
            <img src={loginIcon} alt="" className="h-14 w-14 shrink-0 object-contain sm:h-20 sm:w-20" />
          </button>
        </div>
      </main>

      <footer className="bg-[#030C31] px-4 py-4 text-center">
        <p>POWERED BY CODYZA</p>
      </footer>
    </div>
  )
}

export default LoginPage
