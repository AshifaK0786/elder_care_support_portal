import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, Heart, Home, MapPin, MessageSquare, ShieldCheck, Star, Truck } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-rose-500" />
            <span className="text-xl font-bold">ElderCare</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary">
              Home
            </Link>
            <Link href="#services" className="text-sm font-medium hover:text-primary">
              Services
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary">
              How It Works
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline" size="sm">
                Log In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Connecting Seniors with Trusted Care Providers
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                ElderCare helps elderly individuals find reliable assistance for daily tasks, from grocery delivery to
                personal care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup?role=elderly">
                  <Button size="lg" className="w-full sm:w-auto">
                    I Need Assistance
                  </Button>
                </Link>
                <Link href="/signup?role=provider">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    I Want to Help
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src="/placeholder.svg?height=400&width=500"
                alt="Elderly person being assisted by a caregiver"
                className="rounded-lg shadow-lg"
                width={500}
                height={400}
              />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We connect seniors with trusted providers for a variety of essential services
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Grocery Delivery",
                  description: "Regular delivery of groceries and essentials to your doorstep",
                  icon: <Truck className="h-10 w-10 text-primary" />,
                },
                {
                  title: "Personal Driving",
                  description: "Safe transportation to appointments, shopping, or social events",
                  icon: <MapPin className="h-10 w-10 text-primary" />,
                },
                {
                  title: "Caretaking",
                  description: "Compassionate personal care and companionship",
                  icon: <Heart className="h-10 w-10 text-primary" />,
                },
                {
                  title: "Housekeeping",
                  description: "Home cleaning and maintenance services",
                  icon: <Home className="h-10 w-10 text-primary" />,
                },
                {
                  title: "Nursing",
                  description: "Professional medical care and health monitoring",
                  icon: <ShieldCheck className="h-10 w-10 text-primary" />,
                },
                {
                  title: "Companionship",
                  description: "Friendly visits and social interaction",
                  icon: <MessageSquare className="h-10 w-10 text-primary" />,
                },
              ].map((service, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="mb-4">{service.icon}</div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform makes it easy to find and connect with trusted service providers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Create an Account",
                  description: "Sign up as someone seeking assistance or as a service provider",
                  number: "1",
                },
                {
                  title: "Find the Right Match",
                  description: "Browse profiles, read reviews, and find the perfect provider for your needs",
                  number: "2",
                },
                {
                  title: "Connect & Receive Care",
                  description: "Request services and stay connected with your trusted providers",
                  number: "3",
                },
              ].map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-6">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>

                  {index < 2 && (
                    <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-primary -translate-x-6">
                      <ChevronRight className="absolute right-0 top-1/2 -translate-y-1/2 text-primary" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Hear from seniors and service providers who use our platform
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  quote:
                    "ElderCare has been a blessing. I found a wonderful caretaker who helps me with groceries and takes me to my doctor appointments.",
                  name: "Margaret J.",
                  role: "Senior User",
                },
                {
                  quote:
                    "As a nurse, I wanted to help seniors in my community. This platform connected me with those who need my services the most.",
                  name: "Robert T.",
                  role: "Nursing Provider",
                },
                {
                  quote:
                    "I was worried about finding trustworthy help for my father. Through ElderCare, we found reliable assistance that has improved his quality of life.",
                  name: "Susan L.",
                  role: "Family Member",
                },
              ].map((testimonial, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="italic mb-4">"{testimonial.quote}"</p>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join our community today and experience the difference quality care can make.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup?role=elderly">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Find Assistance
                </Button>
              </Link>
              <Link href="/signup?role=provider">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-primary w-full sm:w-auto"
                >
                  Become a Provider
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-200 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-rose-500" />
                <span className="text-xl font-bold text-white">ElderCare</span>
              </div>
              <p className="text-slate-400">Connecting seniors with trusted care providers since 2023.</p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-slate-400 hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="text-slate-400 hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="#how-it-works" className="text-slate-400 hover:text-white">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="text-slate-400 hover:text-white">
                    Log In
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="text-slate-400 hover:text-white">
                    Sign Up
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Services</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white">
                    Grocery Delivery
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white">
                    Personal Driving
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white">
                    Caretaking
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white">
                    Housekeeping
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white">
                    Nursing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Contact Us</h3>
              <address className="not-italic text-slate-400">
                <p>123 Care Street</p>
                <p>Anytown, ST 12345</p>
                <p className="mt-2">support@eldercare.example</p>
                <p>(555) 123-4567</p>
              </address>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; {new Date().getFullYear()} ElderCare Support Portal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
