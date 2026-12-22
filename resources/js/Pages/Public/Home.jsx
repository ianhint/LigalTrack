
import PublicLayout from '@/Layouts/PublicLayout';
import { ArrowRight, PlayCircle, ShieldCheck, Scale, CalendarDays,BriefcaseBusiness, Users,CalendarCheck, FileText,MessageSquare, ClipboardList,LockKeyhole,BellRing,ChartNoAxesCombined,UserCheck, LogIn,
FolderPlus,Clock,TrendingUp,ArrowUpRight,MapPin,Phone,Mail,Send} from 'lucide-react';



   

export default function Home() {
    return (
        <PublicLayout>

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#102744]">

                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

                    {/* Left Content */}
                    <div className="relative z-10">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6A343]/30 bg-white/5 px-4 py-2 text-sm font-semibold text-[#D6A343]">
                            <Scale size={17} />
                            Modern Legal Case Management
                        </div>

                        <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                            Manage Your Legal Cases

                            <span className="mt-2 block text-[#D6A343]">
                                Smarter & Easier
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                            LegalTrack helps law firms, lawyers and clients
                            manage legal cases, hearing schedules and important
                            documents through one organized digital platform.
                        </p>

                        {/* Buttons */}
                        <div className="mt-9 flex flex-wrap gap-4">

                            <a
                                href="#services"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#D6A343] px-7 py-4 font-bold text-white transition hover:bg-[#bd8d30]"
                            >
                                Explore Services
                                <ArrowRight size={19} />
                            </a>

                            <a
                                href="#about"
                                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#102744]"
                            >
                                <PlayCircle size={19} />
                                Learn More
                            </a>

                        </div>

                        {/* Trust Points */}
                        <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-300">

                            <div className="flex items-center gap-2">
                                <ShieldCheck className="text-[#D6A343]" size={20} />
                                Secure Documents
                            </div>

                            <div className="flex items-center gap-2">
                                <CalendarDays className="text-[#D6A343]" size={20} />
                                Organized Hearings
                            </div>

                        </div>

                    </div>

                    {/* Right Image */}
                    <div className="relative">

                        <div className="absolute -inset-4 rounded-3xl bg-[#D6A343]/10 blur-2xl"></div>

                        <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">

                            <img
                                src="/images/hero-legal.jpg"
                                alt="Professional courthouse architecture"
                                className="h-[350px] w-full object-cover sm:h-[450px]"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#102744]/60 to-transparent"></div>

                            <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-white/95 p-5 shadow-xl backdrop-blur">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343]">
                                        <Scale size={25} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-[#102744]">
                                            One Platform. Better Legal Management.
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Cases, Clients, Hearings & Documents
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* About Section */}
            <section id="about" className="bg-white px-5 py-20 lg:py-28">
    <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* About Image */}
        <div className="relative">
            <img
                src="/images/about-legal.jpg"
                alt="Legal professionals working together"
                className="h-[350px] w-full rounded-2xl object-cover shadow-xl sm:h-[450px]"
            />

            <div className="absolute -bottom-6 -right-3 rounded-xl bg-[#102744] p-6 text-white shadow-xl sm:-right-6">
                <h3 className="text-3xl font-extrabold text-[#D6A343]">
                    100%
                </h3>
                <p className="mt-1 text-sm">Digital Case Management</p>
            </div>
        </div>

        {/* About Content */}
        <div className="pt-5 lg:pt-0">
            <p className="font-bold uppercase tracking-[3px] text-[#D6A343]">
                About LegalTrack
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102744] sm:text-4xl">
                Making Legal Case Management
                <span className="text-[#D6A343]"> Simple & Organized</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
                LegalTrack is a digital legal case and court proceedings
                management system designed for law firms and legal
                professionals. It helps organize case information,
                client records, hearing schedules and legal documents
                in one centralized platform.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
                Our goal is to reduce paperwork, improve communication
                and make everyday legal office operations more efficient
                through a secure and user-friendly digital system.
            </p>

            <div className="mt-8 space-y-4">
                {[
                    'Centralized legal case records',
                    'Organized hearing and appointment schedules',
                    'Secure document management',
                    'Better communication between lawyers and clients',
                ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D6A343]/15 text-sm font-bold text-[#D6A343]">
                            ✓
                        </div>
                        <p className="font-medium text-slate-700">{item}</p>
                    </div>
                ))}
            </div>

        </div>
    </div>
            </section>

            {/* Services Section */}
           <section id="services" className="bg-[#F5F7FA] px-5 py-20 lg:py-28">

    <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

            <p className="font-bold uppercase tracking-[3px] text-[#D6A343]">
                Our Services
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102744] sm:text-4xl">
                Complete Legal Management Services
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
                Manage your law firm's daily activities through one
                organized and easy-to-use digital platform.
            </p>

        </div>

        {/* Service Cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {[
                {
                    icon: BriefcaseBusiness,
                    title: 'Case Management',
                    description: 'Create, manage and track legal cases with organized case information and status updates.',
                },
                {
                    icon: Users,
                    title: 'Client Management',
                    description: 'Maintain client profiles, contact information and their associated legal case records.',
                },
                {
                    icon: CalendarCheck,
                    title: 'Hearing Management',
                    description: 'Schedule court hearings, manage important dates and keep track of upcoming proceedings.',
                },
                {
                    icon: FileText,
                    title: 'Document Management',
                    description: 'Upload, organize and access important legal documents from one centralized location.',
                },
                {
                    icon: MessageSquare,
                    title: 'Communication',
                    description: 'Improve communication between lawyers, staff members and clients through the platform.',
                },
                {
                    icon: ClipboardList,
                    title: 'Case Reports',
                    description: 'View case summaries, progress reports and important legal case information.',
                },
            ].map((service, index) => {
                const Icon = service.icon;

                return (
                    <div
                        key={index}
                        className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >

                        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343] transition group-hover:bg-[#D6A343] group-hover:text-white">
                            <Icon size={30} />
                        </div>

                        <h3 className="mt-7 text-xl font-bold text-[#102744]">
                            {service.title}
                        </h3>

                        <p className="mt-4 leading-7 text-slate-600">
                            {service.description}
                        </p>

                        <div className="mt-6 flex items-center gap-2 font-bold text-[#D6A343]">
                            Learn More
                            <ArrowRight size={17} />
                        </div>

                    </div>
                );
            })}

        </div>

    </div>

           </section>

           {/* Features Section */}
           <section id="features" className="bg-white px-5 py-20 lg:py-28">

    <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">

            <p className="font-bold uppercase tracking-[3px] text-[#D6A343]">
                Powerful Features
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102744] sm:text-4xl">
                Everything Your Law Firm Needs
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
                Smart tools and useful features designed to make
                legal case management more secure, efficient and organized.
            </p>

        </div>

        {/* Features Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {[
                {
                    icon: LockKeyhole,
                    title: 'Secure Access',
                    description: 'Role-based access helps protect sensitive case and client information.',
                },
                {
                    icon: BellRing,
                    title: 'Smart Notifications',
                    description: 'Get reminders about upcoming hearings and important case activities.',
                },
                {
                    icon: ChartNoAxesCombined,
                    title: 'Dashboard & Reports',
                    description: 'Monitor case progress and view useful information through reports.',
                },
                {
                    icon: UserCheck,
                    title: 'Role Management',
                    description: 'Manage permissions for administrators, lawyers, staff and clients.',
                },
                {
                    icon: FileText,
                    title: 'Digital Documents',
                    description: 'Keep important legal files organized and accessible.',
                },
                {
                    icon: CalendarDays,
                    title: 'Hearing Calendar',
                    description: 'Keep track of hearing schedules and important legal dates.',
                },
                {
                    icon: Users,
                    title: 'Client Records',
                    description: 'Maintain client profiles and their related case information.',
                },
                {
                    icon: ClipboardList,
                    title: 'Case Tracking',
                    description: 'Follow case progress and maintain updated case status information.',
                },
            ].map((feature, index) => {
                const Icon = feature.icon;

                return (
                    <div
                        key={index}
                        className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D6A343] hover:shadow-lg"
                    >

                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343]">
                            <Icon size={27} />
                        </div>

                        <h3 className="mt-6 text-lg font-bold text-[#102744]">
                            {feature.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            {feature.description}
                        </p>

                    </div>
                );
            })}

        </div>

    </div>

           </section>


           {/* How It Works Section */}
           <section id="how-it-works" className="bg-[#102744] px-5 py-20 lg:py-28">

    <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">

            <p className="font-bold uppercase tracking-[3px] text-[#D6A343]">
                How It Works
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                Get Started in Four Simple Steps
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
                LegalTrack makes legal office management simple.
                Follow these steps to start managing your legal activities digitally.
            </p>

        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            {[
                {
                    number: '01',
                    icon: UserCheck,
                    title: 'Create Account',
                    description: 'Register your account and get access according to your assigned role.',
                },
                {
                    number: '02',
                    icon: FolderPlus,
                    title: 'Add Legal Cases',
                    description: 'Create case records and add related client and legal information.',
                },
                {
                    number: '03',
                    icon: CalendarCheck,
                    title: 'Manage Activities',
                    description: 'Organize hearing schedules, documents and important case updates.',
                },
                {
                    number: '04',
                    icon: ChartNoAxesCombined,
                    title: 'Track Progress',
                    description: 'Monitor case status and review reports from your dashboard.',
                },
            ].map((step, index) => {
                const Icon = step.icon;

                return (
                    <div key={index} className="relative text-center">

                        {/* Step Number */}
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-[#D6A343]/40 bg-white/5 text-[#D6A343]">
                            <Icon size={34} />
                        </div>

                        <p className="mt-6 text-sm font-extrabold tracking-widest text-[#D6A343]">
                            STEP {step.number}
                        </p>

                        <h3 className="mt-3 text-xl font-bold text-white">
                            {step.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-300">
                            {step.description}
                        </p>

                    </div>
                );
            })}

        </div>

    </div>

           </section>

           {/* Why Choose LegalTrack Section */}
           <section className="bg-[#F5F7FA] px-5 py-20 lg:py-28">

    <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left Content */}
        <div>
            <p className="font-bold uppercase tracking-[3px] text-[#D6A343]">
                Why Choose LegalTrack
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102744] sm:text-4xl">
                A Smarter Way to Manage Your
                <span className="text-[#D6A343]"> Legal Practice</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
                Managing legal cases manually can be time-consuming
                and difficult. LegalTrack brings important legal
                activities together in one organized digital platform.
            </p>

            <div className="mt-9 space-y-7">

                {[
                    {
                        icon: Clock,
                        title: 'Save Time & Reduce Paperwork',
                        description: 'Manage case records and documents digitally instead of depending on manual paperwork.',
                    },
                    {
                        icon: ShieldCheck,
                        title: 'Secure Information',
                        description: 'Role-based access helps ensure that users can access information according to their permissions.',
                    },
                    {
                        icon: TrendingUp,
                        title: 'Improve Productivity',
                        description: 'Organize daily activities, hearing schedules and case progress from one place.',
                    },
                    {
                        icon: Users,
                        title: 'Better Team Collaboration',
                        description: 'Help lawyers, staff and clients stay connected through organized information.',
                    },
                ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div key={index} className="flex gap-5">

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343]">
                                <Icon size={26} />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-[#102744]">
                                    {item.title}
                                </h3>

                                <p className="mt-2 leading-7 text-slate-600">
                                    {item.description}
                                </p>
                            </div>

                        </div>
                    );
                })}

            </div>
        </div>

        {/* Right Image */}
        <div className="relative">
            <img
                src="/images/lawyer.jpg"
                alt="Legal professional working"
                className="h-[400px] w-full rounded-2xl object-cover shadow-xl sm:h-[520px]"
            />

            <div className="absolute -bottom-5 left-5 right-5 rounded-xl bg-white p-6 shadow-xl sm:left-10 sm:right-10">
                <h3 className="text-xl font-extrabold text-[#102744]">
                    Organized. Secure. Efficient.
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                    Everything your law firm needs to manage legal
                    activities in one centralized platform.
                </p>
            </div>
        </div>

    </div>

           </section>

           {/* Call To Action Section */}
           <section className="bg-white px-5 py-20 lg:py-24">

    <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden rounded-3xl bg-[#102744] px-7 py-16 text-center sm:px-12 lg:px-20">

            {/* Background Decoration */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D6A343]/10"></div>
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/5"></div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-3xl">

                <p className="font-bold uppercase tracking-[3px] text-[#D6A343]">
                    Get Started Today
                </p>

                <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                    Ready to Manage Your Legal Cases Smarter?
                </h2>

                <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
                    Simplify your legal office activities with organized
                    case records, hearing schedules and digital document
                    management through LegalTrack.
                </p>

                {/* Buttons */}
                <div className="mt-9 flex flex-wrap justify-center gap-4">

                    <a
                        href="/register"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#D6A343] px-7 py-4 font-bold text-white transition hover:bg-[#bd8d30]"
                    >
                        Create Your Account
                        <ArrowUpRight size={19} />
                    </a>

                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#102744]"
                    >
                        Contact Us
                    </a>

                </div>

            </div>

        </div>

    </div>

           </section>

           {/* Contact Section */}
            <section id="contact" className="bg-[#F5F7FA] px-5 py-20 lg:py-28">

    <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">

            <p className="font-bold uppercase tracking-[3px] text-[#D6A343]">
                Contact Us
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102744] sm:text-4xl">
                Let's Talk About Your Needs
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
                Have questions about LegalTrack? Send us a message
                and our team will get back to you.
            </p>

        </div>

        {/* Contact Content */}
        <div className="mt-14 grid gap-10 rounded-3xl bg-white p-7 shadow-sm md:p-12 lg:grid-cols-2">

            {/* Left Side */}
            <div>

                <h3 className="text-2xl font-extrabold text-[#102744]">
                    Get in Touch
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                    We are here to help you understand how LegalTrack
                    can improve your legal case management process.
                </p>

                <div className="mt-9 space-y-7">

                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343]">
                            <MapPin size={23} />
                        </div>

                        <div>
                            <h4 className="font-bold text-[#102744]">Our Location</h4>
                            <p className="mt-1 text-sm text-slate-600">
                                Dhaka, Bangladesh
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343]">
                            <Phone size={23} />
                        </div>

                        <div>
                            <h4 className="font-bold text-[#102744]">Phone Number</h4>
                            <p className="mt-1 text-sm text-slate-600">
                                Contact information coming soon
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343]">
                            <Mail size={23} />
                        </div>

                        <div>
                            <h4 className="font-bold text-[#102744]">Email Address</h4>
                            <p className="mt-1 text-sm text-slate-600">
                                Contact information coming soon
                            </p>
                        </div>
                    </div>

                </div>

            </div>

            {/* Right Side - Contact Form UI */}
            <div>

                <h3 className="text-2xl font-extrabold text-[#102744]">
                    Send Us a Message
                </h3>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        alert('Thank you! Contact form backend will be connected later.');
                    }}
                    className="mt-7 space-y-5"
                >

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Your Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            required
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-[#D6A343]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-[#D6A343]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Subject
                        </label>
                        <input
                            type="text"
                            placeholder="Enter message subject"
                            required
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-[#D6A343]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Your Message
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Write your message..."
                            required
                            className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-[#D6A343]"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#102744] px-6 py-4 font-bold text-white transition hover:bg-[#D6A343]"
                    >
                        Send Message
                        <Send size={18} />
                    </button>

                </form>

            </div>

        </div>

    </div>

            </section>

        </PublicLayout>
    );
}
