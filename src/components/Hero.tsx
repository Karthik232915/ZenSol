import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-32"
    >
      {/* 🔹 Running Banner (Below Navbar) - full-width, small, slow loop marquee */}
      <div className="absolute top-20 left-0 w-full z-20 pointer-events-none">
        <a
          href="https://forms.gle/wx6JA6CZ477dTmzS6"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Register for final year projects"
          className="block pointer-events-auto w-full"
        >
          <div className="w-full overflow-hidden bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500 text-white shadow-md ring-1 ring-white/10 px-6 py-2">
            {/* marquee content - duplicated for smooth loop */}
            <motion.div
              className="inline-flex items-center whitespace-nowrap"
              style={{ gap: 24 }}
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
            >
              <span className="font-semibold text-sm md:text-base flex items-center">
                <span className="mr-2">🚀</span>
                Providing Final Year Projects — Click to Register!
              </span>
              <span className="font-semibold text-sm md:text-base flex items-center">
                <span className="mr-2">🎓</span>
                Comprehensive Training • Real Projects • Placement Support
              </span>
              <span className="font-semibold text-sm md:text-base flex items-center">
                <span className="mr-2">💡</span>
                Build, Learn, and Launch with ZenSol — Join Now
              </span>

              {/* duplicated copies for continuous loop */}
              <span className="font-semibold text-sm md:text-base flex items-center">
                <span className="mr-2">🚀</span>
                Providing Final Year Projects — Click to Register!
              </span>
              <span className="font-semibold text-sm md:text-base flex items-center">
                <span className="mr-2">🎓</span>
                Comprehensive Training • Real Projects • Placement Support
              </span>
              <span className="font-semibold text-sm md:text-base flex items-center">
                <span className="mr-2">💡</span>
                Build, Learn, and Launch with ZenSol — Join Now
              </span>
            </motion.div>
          </div>
        </a>
      </div>

      {/* 🌌 Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-20"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* 🌟 Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 mt-10">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-blue-100 rounded-full text-sm font-medium text-gray-700"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4 mr-2 text-green-500" />
            Smart Products. Seamless Services. The Zen Way
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className="text-5xl md:text-7xl font-bold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              ZenSol
            </span>
            <br />
            <span className="text-gray-800">Software Solutions</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Empowering businesses with cutting-edge technology solutions and
            comprehensive training programs. Transform your digital journey with
            our expertise.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
