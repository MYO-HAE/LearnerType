import type { Metadata } from 'next';
import Link from 'next/link';
import { t } from '@/lib/translations';
import ModelCard from '@/components/ModelCard';

export const metadata: Metadata = {
  title: 'Gardner Multiple Intelligences Quiz - 7 Intelligence Types',
  description: 'Discover your strengths through Gardner\'s Multiple Intelligences theory. Measure your Logical-Mathematical, Linguistic, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, and Intrapersonal intelligences.',
  openGraph: {
    title: 'Gardner Multiple Intelligences Quiz',
    description: 'Discover your strengths through Gardner\'s Multiple Intelligences theory',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Gardner Multiple Intelligences Quiz',
    description: 'Discover your strengths through Gardner\'s Multiple Intelligences theory',
  },
  alternates: {
    canonical: '/gardner',
  },
};

export default function GardnerLandingPage() {
  const locale = 'en';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        {t('seo.gardner.heading', locale)}
      </h1>
      
      <div className="prose max-w-none mb-8">
        <p className="text-xl text-gray-700 leading-relaxed mb-6">
          {t('seo.gardner.intro', locale)}
        </p>
        
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('models.gardner.name', locale)}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('models.gardner.description', locale)}
          </p>
          <p className="text-sm text-gray-600">
            {t('intro.timeEstimate', locale)}: {t('models.gardner.timeEstimate', locale)}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        <Link
          href="/intro/gardner"
          className="px-8 py-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium text-center text-lg"
        >
          {t('seo.gardner.takeQuiz', locale)}
        </Link>
        <Link
          href="/"
          className="px-8 py-4 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium text-center text-lg"
        >
          {t('common.tryAnotherModel', locale)}
        </Link>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          {t('home.selectModel', locale)}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ModelCard model="vark" />
          <ModelCard model="kolb" />
          <ModelCard model="gardner" />
        </div>
      </div>
    </div>
  );
}

