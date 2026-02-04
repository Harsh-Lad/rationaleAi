import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-hero">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-soft sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
            RationaleAI
          </h1>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Characters */}
          <div className="flex justify-center gap-8 mb-8">
            <span className="text-8xl animate-float" style={{ animationDelay: '0ms' }}>🦉</span>
            <span className="text-8xl animate-float" style={{ animationDelay: '500ms' }}>🦊</span>
          </div>

          {/* Heading */}
          <div className="space-y-4 animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-display font-bold bg-gradient-to-r from-primary-600 via-purple-600 to-secondary-500 bg-clip-text text-transparent leading-tight">
              Discover Hidden Biases
            </h1>
            <p className="text-2xl md:text-3xl font-display text-gray-700 font-medium">
              in Videos, Articles, and Images
            </p>
          </div>

          {/* Description */}
          <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Meet <span className="font-semibold text-primary-600">Ollie the Owl</span> and{' '}
            <span className="font-semibold text-secondary-600">Felix the Fox</span>! They'll guide you through
            understanding bias, stereotypes, and one-sided narratives in the content you encounter.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div className="bg-white rounded-3xl shadow-card p-8 text-left hover:scale-105 transition-all duration-300 group border-2 border-transparent hover:border-primary-200">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🎥</div>
              <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                Analyze Videos
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Paste a YouTube link and we'll analyze the video transcript for hidden biases
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-card p-8 text-left hover:scale-105 transition-all duration-300 group border-2 border-transparent hover:border-secondary-200">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">📝</div>
              <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                Check Articles
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Upload PDFs or paste text to discover different perspectives and biases
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-card p-8 text-left hover:scale-105 transition-all duration-300 group border-2 border-transparent hover:border-accent-200">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🖼️</div>
              <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                Scan Images
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Upload images with text and we'll extract and analyze them for bias
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary-100 via-purple-100 to-secondary-100 rounded-3xl shadow-card p-8 text-left hover:scale-105 transition-all duration-300 group border-2 border-primary-300">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🌟</div>
              <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                Learn & Grow
              </h3>
              <p className="text-gray-700 leading-relaxed font-medium">
                Get friendly, story-based explanations that develop critical thinking skills
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-8 animate-scale-in">
            <Link href="/analyze">
              <Button variant="primary" className="text-xl shadow-glow hover:shadow-glow-lg">
                Start Analyzing 🚀
              </Button>
            </Link>
          </div>

          {/* Safety Note */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mt-8 bg-white/70 rounded-full px-6 py-3 backdrop-blur-sm">
            <span>🔒 Safe & Private</span>
            <span>•</span>
            <span>📊 No data stored</span>
            <span>•</span>
            <span>🎓 Educational purposes</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          <p>RationaleAI - Helping students understand bias and think critically</p>
        </div>
      </footer>
    </div>
  );
}
