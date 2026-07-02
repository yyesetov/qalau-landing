
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import styles from './styles.module.css';
import { EMAIL_ADDRESS, PHONE_NUMBER } from '@/config/constants';
import { PARTNERS } from './data';
import Reveal from '../reveal';

import Mail from '../../../public/assets/contacts/mail.png';
import Phone from '../../../public/assets/contacts/call.png';
import WhatsApp from '../../../public/assets/contacts/whatsapp.png';
import Telegram from '../../../public/assets/contacts/telegram.png';

const PartnersBlock = () => {
  const t = useTranslations('Header');
  const tContacts = useTranslations('Contacts');
  const tPartners = useTranslations('Partners');

  /* the list is rendered twice for a seamless marquee loop */
  const marqueeItems = [...PARTNERS, ...PARTNERS];

  return (
    <section id='partners' className={styles.wrapper}>
      <Reveal>
        <h2 className={styles.sectionTitle}>{t('partners')}</h2>
      </Reveal>

      <Reveal delay={100}>
        <div className={styles.marquee}>
          <div className={styles.marqueeTrack}>
            {marqueeItems.map((partner, idx) => (
              <Link key={`${partner.id}-${idx}`} href={partner.link} target='_blank' className={styles.partner}>
                <Image src={partner.image} alt={tPartners(`partner${partner.id}`)} height={56} className={styles.partnerLogo} />
                <div className={styles.partnerTitle}>{tPartners(`partner${partner.id}`)}</div>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={150}>
        <div className={styles.contactsBlock}>
          <div className={styles.bluredBg}></div>
          <div className={styles.contactContent}>

            <div className={styles.contactTop}>
              <div className={styles.contactTitle}>
                {tContacts('joinTitle')}
              </div>

              <div className={styles.messangers}>
                <Link href={`https://wa.me/${PHONE_NUMBER}`} target="_blank">
                  <div className={styles.whatsapp}>
                    <Image src={WhatsApp} alt='whatsapp'/>
                    <div className={styles.messangerTitle}>WhatsApp</div>
                  </div>
                </Link>
                <Link href={`https://t.me/${PHONE_NUMBER}`} target="_blank">
                  <div className={styles.telegram}>
                    <Image src={Telegram} alt='telegram'/>
                    <div className={styles.messangerTitle}>Telegram</div>
                  </div>
                </Link>
              </div>
            </div>

            <div className={styles.contactBottom}>
              <div className={styles.mailPhone}>
                <Link href={`mailto:${EMAIL_ADDRESS}`} target="_blank">
                  <div className={styles.mpItem}>
                    <Image src={Mail} alt='mail'/>
                    <div className={styles.mpTitle}>{EMAIL_ADDRESS}</div>
                  </div>
                </Link>
                <div className={styles.mpDivider} />
                <div className={styles.mpItem}>
                  <Image src={Phone} alt='phone'/>
                  <div className={styles.mpTitle}>{PHONE_NUMBER}</div>
                </div>
              </div>

              <div className={styles.eqInfo}>
                {tContacts('company1')} <br />
                {tContacts('company2')} <br />
                {tContacts('company3')}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default PartnersBlock;
