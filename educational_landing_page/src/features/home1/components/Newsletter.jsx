import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'
import Input from '../../../components/common/Input'

// Import assets
import newsletterLeft from '../../../assets/newsletter_left.png'
import newsletterRight from '../../../assets/newsletter_right.png'

function Newsletter() {
  return (
    <section id="blogs" className="pb-16 pt-4 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[42px] bg-[#5d31ff] px-6 py-10 text-white shadow-[0_35px_100px_rgba(89,45,255,0.25)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          {/* Left Side Image */}
          <div className="absolute bottom-0 left-0 hidden h-[90%] w-[25%] lg:block">
            <img 
              src={newsletterLeft} 
              alt="Student" 
              className="h-full w-full object-contain object-bottom"
            />
          </div>

          {/* Right Side Image */}
          <div className="absolute bottom-0 right-0 hidden h-[90%] w-[25%] lg:block">
            <img 
              src={newsletterRight} 
              alt="Student" 
              className="h-full w-full object-contain object-bottom"
            />
          </div>

          <div className="relative mx-auto max-w-[620px] text-center z-10">
            <h2 className="text-[2.4rem] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[3.3rem]">
              Subscribe to our newsletter for updates
            </h2>
            <p className="mx-auto mt-5 max-w-[520px] text-base leading-7 text-white/80">
              Stay informed with the latest news, insights, and updates delivered straight to your inbox.
            </p>
            <div className="mx-auto mt-10 flex max-w-[520px] flex-col gap-4 sm:flex-row">
              <Input 
                placeholder="Email address" 
                variant="purple" 
                className="w-full flex-1 border-white/40 bg-white/10" 
              />
              <Button 
                variant="secondary" 
                className="!h-14 sm:w-auto min-w-[150px] text-[#5d31ff] px-10"
                fullWidth
                wrapperClassName="sm:w-auto sm:inline-flex !h-14"
              >
                Submit
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Newsletter
