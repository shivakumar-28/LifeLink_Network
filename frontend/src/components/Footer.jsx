import { Link } from 'react-router-dom'

import { useTranslation } from 'react-i18next'

import { Heart, Mail, Phone, MapPin } from 'lucide-react'



export function Footer() {

  const { t } = useTranslation()



  const footerLinks = {

    [t('footerPlatform')]: [

      { label: t('footerEmergencyRequests'), to: '/requests' },

      { label: t('footerEmergencyCenter'), to: '/emergency' },

      { label: t('footerDonorMap'), to: '/map' },

      { label: t('footerAiMatching'), to: '/ai-match' },

      { label: t('footerHospitalPortal'), to: '/hospital' },

    ],

    [t('footerCompany')]: [

      { label: t('footerAbout'), to: '/' },

      { label: t('footerCareers'), to: '/' },

      { label: t('footerPress'), to: '/' },

      { label: t('footerContact'), to: '/' },

    ],

    [t('footerLegal')]: [

      { label: t('footerPrivacy'), to: '/' },

      { label: t('footerTerms'), to: '/' },

      { label: t('footerHipaa'), to: '/' },

    ],

  }



  return (

    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">

          <div className="lg:col-span-2">

            <Link to="/" className="flex items-center gap-2">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">

                <Heart className="h-5 w-5 text-white fill-white" />

              </div>

              <span className="font-bold text-xl">LifeLink Network</span>

            </Link>

            <p className="mt-4 max-w-sm text-sm text-gray-600 dark:text-gray-400 leading-relaxed">

              {t('footerTagline')}

            </p>

            <div className="mt-6 space-y-2 text-sm text-gray-500">

              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-red-500" /> support@lifelink.network</p>

              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-red-500" /> +91 1800 543 3546</p>

              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-red-500" /> Global Health Network</p>

            </div>

          </div>

          {Object.entries(footerLinks).map(([title, links]) => (

            <div key={title}>

              <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-900 dark:text-white mb-4">{title}</h4>

              <ul className="space-y-3">

                {links.map((link) => (

                  <li key={link.label}>

                    <Link to={link.to} className="text-sm text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors">

                      {link.label}

                    </Link>

                  </li>

                ))}

              </ul>

            </div>

          ))}

        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500">{t('footerCopyright')}</p>

          <p className="text-sm text-gray-500">{t('footerBuilt')}</p>

        </div>

      </div>

    </footer>

  )

}


