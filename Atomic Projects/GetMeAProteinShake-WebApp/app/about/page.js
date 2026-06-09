import React from 'react';

const About = () => {
    return (
        <div className="container mx-auto px-8 md:px-4 py-12">
            {/* Hero Section */}
            <div className="text-center mb-16">
                <div className="inline-block p-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl mb-4">
                    <span className="text-5xl">💪</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
                    About Get Me A Protein Shake
                </h1>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                    Fuel your creative journey with the support of your fans — one protein shake at a time
                </p>
            </div>

            {/* Main Description Card */}
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-white/10">
                <p className="text-gray-200 text-lg leading-relaxed">
                    Get Me A Protein Shake is a next-generation crowdfunding platform designed specifically for creators who want to 
                    fund their projects with the active support of their community. It's a space where your fans can directly contribute 
                    to your creative endeavors by fueling you with protein shakes. Unlock the potential of your fanbase and bring your 
                    most ambitious projects to life.
                </p>
            </div>

            {/* How It Works Section */}
            <h2 className="text-3xl font-bold text-center mb-10 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-orange-500/50">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <img className="w-12 h-12" src="/group.gif" alt="Fans Want to Collaborate" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Fans Want to Collaborate</h3>
                    <p className="text-gray-400">Your fans are enthusiastic about collaborating with you on your projects and helping you grow.</p>
                </div>
                <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-orange-500/50">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <img className="w-12 h-12" src="/coin.gif" alt="Support Through Shake" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Support Through Shakes</h3>
                    <p className="text-gray-400">Receive support from your fans in the form of protein shake purchases, directly fueling your project funding.</p>
                </div>
                <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-orange-500/50">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="text-3xl">🚀</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Launch Your Vision</h3>
                    <p className="text-gray-400">Take your projects from concept to reality with the collective power of your community.</p>
                </div>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {/* Creators Benefits */}
                <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20">
                    <h2 className="text-2xl font-semibold mb-4 text-blue-400 flex items-center gap-2">
                        <span>🎨</span> Benefits for Creators
                    </h2>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-2"><span className="text-blue-400">✓</span> Direct financial support from your fanbase</li>
                        <li className="flex items-start gap-2"><span className="text-blue-400">✓</span> Engage with your fans on a more personal level</li>
                        <li className="flex items-start gap-2"><span className="text-blue-400">✓</span> Access to a platform tailored for creative projects</li>
                        <li className="flex items-start gap-2"><span className="text-blue-400">✓</span> Analytics and insights to grow your community</li>
                    </ul>
                </div>

                {/* Fans Benefits */}
                <div className="bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-xl p-6 border border-green-500/20">
                    <h2 className="text-2xl font-semibold mb-4 text-green-400 flex items-center gap-2">
                        <span>❤️</span> Benefits for Fans
                    </h2>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-2"><span className="text-green-400">✓</span> Directly contribute to the success of your favorite creators</li>
                        <li className="flex items-start gap-2"><span className="text-green-400">✓</span> Exclusive rewards and perks for supporting creators</li>
                        <li className="flex items-start gap-2"><span className="text-green-400">✓</span> Be part of the creative process and connect with creators</li>
                        <li className="flex items-start gap-2"><span className="text-green-400">✓</span> Early access to new projects and content</li>
                    </ul>
                </div>

                {/* Collaboration Benefits */}
                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
                    <h2 className="text-2xl font-semibold mb-4 text-purple-400 flex items-center gap-2">
                        <span>🤝</span> Benefits of Collaboration
                    </h2>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> Unlock new opportunities through collaboration</li>
                        <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> Expand your network and reach a wider audience</li>
                        <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> Combine skills and resources to create innovative projects</li>
                    </ul>
                </div>

                {/* Community Benefits */}
                <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl p-6 border border-orange-500/20">
                    <h2 className="text-2xl font-semibold mb-4 text-orange-400 flex items-center gap-2">
                        <span>🌍</span> Supportive Community
                    </h2>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-2"><span className="text-orange-400">✓</span> Join a community that values creativity and inclusivity</li>
                        <li className="flex items-start gap-2"><span className="text-orange-400">✓</span> Find encouragement and inspiration from fellow members</li>
                        <li className="flex items-start gap-2"><span className="text-orange-400">✓</span> Collaborate on projects and share resources</li>
                    </ul>
                </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl p-10 border border-orange-500/20">
                <h2 className="text-2xl font-bold mb-3 text-white">Ready to Start Your Journey?</h2>
                <p className="text-gray-300 mb-6">Join thousands of creators already fueling their dreams</p>
                <button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold px-8 py-3 rounded-xl transition-all transform hover:scale-105 shadow-lg">
                    Get Started Today
                </button>
            </div>
        </div>
    );
}

export default About;

export const metadata = {
    title: "About - Get Me A Protein Shake",
}