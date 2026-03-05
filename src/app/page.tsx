"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardDashboard from "@/components/sections/hero/HeroBillboardDashboard";
import FeatureCardTwelve from "@/components/sections/feature/FeatureCardTwelve";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Briefcase, CheckCircle, Globe, Mail, Rocket, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="smallMedium"
      sizing="medium"
      background="circleGradient"
      cardStyle="solid"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Pulse Digital Studio"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Services", id: "services" },
            { name: "Work", id: "featured-work" },
            { name: "Process", id: "process" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" },
          ]}
          button={{
            text: "Start a Project",            href: "#contact"}}
          animateOnLoad={true}
          className="backdrop-blur-md bg-opacity-90"
          navItemClassName="text-sm font-medium hover:text-[var(--primary-cta)] transition-colors"
          buttonClassName="px-6 py-2.5 rounded-[var(--border-radius)] font-semibold"
          buttonTextClassName="text-xs uppercase tracking-widest"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardDashboard
          title="WE BUILD DIGITAL EXPERIENCES THAT POWER MODERN BRANDS"
          description="Pulse Digital Studio helps businesses grow with high-performance websites, powerful branding, and smart digital systems designed for innovation."
          tag="Digital Agency"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Start Your Project", href: "#contact" },
            { text: "View Our Work", href: "#featured-work" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          dashboard={{
            title: "Digital Performance Hub",            logoIcon: Zap,
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/dark-futuristic-digital-gradient-backgro-1772688599553-c1546dc2.png",            searchPlaceholder: "Search projects...",            buttons: [
              { text: "Dashboard", href: "#" },
              { text: "Analytics", href: "#" },
            ],
            sidebarItems: [
              { icon: Rocket, active: true },
              { icon: Briefcase },
              { icon: Globe },
            ],
            stats: [
              {
                title: "Projects Delivered",                values: [150, 185, 220],
                description: "Successful launches"},
              {
                title: "Client Satisfaction",                values: [95, 97, 99],
                valueSuffix: "%",                description: "Average rating"},
              {
                title: "Performance Boost",                values: [45, 62, 78],
                valueSuffix: "%",                description: "Average improvement"},
            ],
            chartTitle: "Project Growth",            chartData: [
              { value: 45 },
              { value: 60 },
              { value: 75 },
              { value: 55 },
              { value: 90 },
            ],
            listTitle: "Recent Projects",            listItems: [
              { icon: Rocket, title: "Startup Landing Page", status: "Launched" },
              { icon: Zap, title: "Brand Identity System", status: "Completed" },
              { icon: Globe, title: "E-Commerce Platform", status: "In Progress" },
            ],
          }}
          ariaLabel="Hero section showcasing Pulse Digital Studio capabilities"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwelve
          title="Our Digital Capabilities"
          description="Comprehensive solutions designed to elevate your digital presence and drive measurable results."
          tag="Services"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[{ text: "Explore All Services", href: "#" }]}
          features={[
            {
              id: "web-design",              label: "Web Design",              title: "Website Design & Development",              items: [
                "High-performance websites built for speed",                "SEO-optimized architecture",                "Conversion-focused design",                "Fully responsive layouts"],
              buttons: [{ text: "Learn More", href: "#" }],
            },
            {
              id: "branding",              label: "Branding",              title: "Brand Identity & Design",              items: [
                "Logo design and brand systems",                "Visual identity strategy",                "Brand guidelines development",                "Comprehensive asset creation"],
              buttons: [{ text: "Explore", href: "#" }],
            },
            {
              id: "ux-ui",              label: "UX/UI",              title: "UI / UX Design",              items: [
                "User-centered interface design",                "Seamless user experience flows",                "Interactive prototypes",                "Accessibility compliance"],
              buttons: [{ text: "Discover", href: "#" }],
            },
            {
              id: "seo",              label: "SEO",              title: "SEO Optimization",              items: [
                "Technical SEO audit and optimization",                "Organic traffic growth strategy",                "Keyword research and strategy",                "Performance tracking and reporting"],
              buttons: [{ text: "Get Started", href: "#" }],
            },
            {
              id: "content",              label: "Content",              title: "Content & Social Strategy",              items: [
                "Strategic content planning",                "Social media optimization",                "Consistent brand messaging",                "Engagement growth strategies"],
              buttons: [{ text: "Partner With Us", href: "#" }],
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="featured-work" data-section="featured-work">
        <ProductCardThree
          title="Selected Projects"
          description="Explore our latest work showcasing design excellence and digital innovation."
          tag="Portfolio"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          products={[
            {
              id: "project-1",              name: "Modern Website Redesign",              price: "View Case Study",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/modern-website-redesign-mockup-with-slee-1772688599356-86e8647e.png",              imageAlt: "Website redesign project"},
            {
              id: "project-2",              name: "Brand Identity Project",              price: "View Case Study",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/creative-branding-project-showcase-with--1772688598371-edaf57e8.png",              imageAlt: "Branding project showcase"},
            {
              id: "project-3",              name: "E-Commerce Platform",              price: "View Case Study",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/e-commerce-store-interface-design-mockup-1772688598751-b72f8e2d.png",              imageAlt: "E-commerce store design"},
            {
              id: "project-4",              name: "Startup Landing Page",              price: "View Case Study",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/startup-landing-page-design-showcase-wit-1772688599150-398c13ee.png",              imageAlt: "Startup landing page design"},
          ]}
          gridVariant="bento-grid"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={true}
          carouselMode="buttons"
        />
      </div>

      <div id="process" data-section="process">
        <MetricCardEleven
          title="Our Process"
          description="A strategic framework designed to deliver excellence at every step of your digital journey."
          tag="Methodology"
          tagIcon={Zap}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "discovery",              value: "01",              title: "Discovery",              description: "Understanding your goals and vision",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/discovery-phase-visualization-showing-re-1772688598601-bc99a82d.png",              imageAlt: "Discovery phase"},
            {
              id: "strategy",              value: "02",              title: "Strategy",              description: "Planning structure, design, and growth",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/strategy-phase-icon-showing-planning-arc-1772688598446-0956a02b.png",              imageAlt: "Strategy planning"},
            {
              id: "build",              value: "03",              title: "Build",              description: "Developing and creating digital assets",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/build-phase-visualization-showing-develo-1772688600670-ff34a5c9.png",              imageAlt: "Build phase"},
            {
              id: "launch",              value: "04",              title: "Launch",              description: "Deploying and optimizing performance",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AVrFRtwRkRdVzvTuJ2sIDZKsuu/launch-phase-icon-showing-deployment-opt-1772688598147-cebcb049.png",              imageAlt: "Launch phase"},
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Who We Are"
          description={[
            "Pulse Digital Studio is a modern digital studio focused on helping businesses grow online through strategy, design, and cutting-edge technology.",            "We build websites and digital systems that are not only visually powerful but engineered for performance, scalability, and user engagement. Our team combines creative excellence with technical expertise to deliver transformative digital experiences.",            "Every project reflects our commitment to innovation, precision, and delivering measurable results that drive real business impact."]}
          showBorder={true}
          useInvertedBackground={true}
          buttons={[{ text: "Learn More", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="cta" data-section="cta">
        <ContactCTA
          tag="Ready to Elevate?"
          tagIcon={Rocket}
          tagAnimation="slide-up"
          title="READY TO BUILD YOUR DIGITAL PRESENCE?"
          description="Let's turn your vision into a powerful digital experience that drives growth and engagement."
          buttons={[
            { text: "Start Your Project", href: "#contact" },
            { text: "Schedule a Call", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get in Touch"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Contact Pulse Digital Studio"
          description="We're excited to hear about your project. Reach out to discuss how we can help your business thrive in the digital landscape."
          buttons={[{ text: "Send Message", href: "#" }]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Pulse Digital Studio"
          columns={[
            {
              items: [
                { label: "Home", href: "#hero" },
                { label: "Services", href: "#services" },
                { label: "Work", href: "#featured-work" },
              ],
            },
            {
              items: [
                { label: "Process", href: "#process" },
                { label: "About", href: "#about" },
                { label: "Contact", href: "#contact" },
              ],
            },
            {
              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Twitter", href: "https://twitter.com" },
              ],
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "hello@pulsedigital.studio", href: "mailto:hello@pulsedigital.studio" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
