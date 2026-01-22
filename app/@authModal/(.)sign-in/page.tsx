import CloseModal from '@/components/CloseModal'
import SignIn from '@/components/SignIn'

const page = () => {
  return (
    <div className="fixed inset-0 z-10">
      <div className="container bg-black/70 flex items-center h-full max-w-lg mx-auto">
        <div className="relative bg-background w-full h-fit py-20 px-2 rounded-lg">
          <div className="absolute top-4 right-4">
            <CloseModal />
          </div>
          <SignIn />
        </div>
      </div>
    </div>
  )
}

export default page
