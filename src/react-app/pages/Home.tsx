import { Link } from "react-router";
import Navigation from "@/react-app/components/Navigation";
import Footer from "@/react-app/components/Footer";
import { Heart, Shield, Users, ArrowRight, Brain, Home, Dumbbell } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-700 opacity-90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Wellness
              <span className="block bg-gradient-to-r from-emerald-200 to-teal-200 bg-clip-text text-transparent">
                Journey Starts Here
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
              Professional mental health support, homecare services, and fitness coaching 
              to help you live your healthiest, happiest life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/services"
                className="inline-flex items-center bg-white text-emerald-600 font-semibold py-4 px-8 rounded-lg hover:bg-emerald-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-emerald-600 transition-all duration-200 transform hover:scale-105"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Wellness Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide holistic care across mental health, homecare, and fitness 
              to support your complete well-being journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl border border-emerald-100 text-center group hover:shadow-lg transition-all duration-300">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-lg w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mental Health Support</h3>
              <p className="text-gray-600 mb-6">
                Professional counseling and therapy for anxiety, depression, and other mental health challenges. 
                Our licensed therapists provide compassionate, evidence-based care.
              </p>
              <Link
                to="/services"
                className="text-emerald-600 font-semibold hover:text-emerald-700 inline-flex items-center"
              >
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl border border-emerald-100 text-center group hover:shadow-lg transition-all duration-300">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-lg w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Home className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Homecare Services</h3>
              <p className="text-gray-600 mb-6">
                Qualified nurses and doctors providing professional healthcare services 
                in the comfort of your home. Perfect for elderly care and recovery support.
              </p>
              <Link
                to="/services"
                className="text-emerald-600 font-semibold hover:text-emerald-700 inline-flex items-center"
              >
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl border border-emerald-100 text-center group hover:shadow-lg transition-all duration-300">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-lg w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Dumbbell className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Fitness Coaching</h3>
              <p className="text-gray-600 mb-6">
                Personalized fitness programs with certified trainers. Whether you're starting 
                your fitness journey or looking to reach new goals, we'll guide you there.
              </p>
              <Link
                to="/services"
                className="text-emerald-600 font-semibold hover:text-emerald-700 inline-flex items-center"
              >
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose WellnessConnect?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to providing exceptional care and support tailored to your unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white p-6 rounded-xl shadow-lg mb-6 mx-auto w-fit">
                <Heart className="h-12 w-12 text-emerald-600 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Compassionate Care</h3>
              <p className="text-gray-600">
                Our team of experienced professionals provides empathetic, 
                person-centered care that respects your dignity and individuality.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white p-6 rounded-xl shadow-lg mb-6 mx-auto w-fit">
                <Shield className="h-12 w-12 text-emerald-600 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Licensed Professionals</h3>
              <p className="text-gray-600">
                All our healthcare providers, therapists, and fitness coaches 
                are fully licensed and certified in their respective fields.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white p-6 rounded-xl shadow-lg mb-6 mx-auto w-fit">
                <Users className="h-12 w-12 text-emerald-600 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Personalized Approach</h3>
              <p className="text-gray-600">
                We create customized care plans and fitness programs 
                tailored to your specific goals, needs, and preferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-3xl mx-auto">
            Take the first step towards better health and well-being. 
            Our team is here to support you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="inline-flex items-center bg-white text-emerald-600 font-semibold py-4 px-8 rounded-lg hover:bg-emerald-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              View Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
