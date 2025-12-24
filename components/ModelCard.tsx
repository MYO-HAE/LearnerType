'use client';

import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import { trackModelSelected } from '@/lib/analytics';

type ModelType = 'vark' | 'kolb' | 'gardner';

interface ModelCardProps {
  model: ModelType;
}

export default function ModelCard({ model }: ModelCardProps) {
  const { locale } = useLocale();

  const modelInfo = {
    vark: {
      name: t('models.vark.name', locale),
      description: t('models.vark.description', locale),
      timeEstimate: t('models.vark.timeEstimate', locale),
      href: '/intro/vark',
    },
    kolb: {
      name: t('models.kolb.name', locale),
      description: t('models.kolb.description', locale),
      timeEstimate: t('models.kolb.timeEstimate', locale),
      href: '/intro/kolb',
    },
    gardner: {
      name: t('models.gardner.name', locale),
      description: t('models.gardner.description', locale),
      timeEstimate: t('models.gardner.timeEstimate', locale),
      href: '/intro/gardner',
    },
  };

  const info = modelInfo[model];

  const handleClick = () => {
    trackModelSelected(model);
  };

  return (
    <Link
      href={info.href}
      onClick={handleClick}
      className="block p-6 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-200"
    >
      <h3 className="text-2xl font-bold mb-2 text-gray-900">{info.name}</h3>
      <p className="text-gray-600 mb-4">{info.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{info.timeEstimate}</span>
        <span className="text-blue-600 font-medium">{t('common.start', locale)} →</span>
      </div>
    </Link>
  );
}

