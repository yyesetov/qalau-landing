
import Link from 'next/link';
import Image from 'next/image';

import styles from './styles.module.css';
import { EMAIL_ADDRESS, PHONE_NUMBER } from '@/config/constants';

import Mail from '../../../public/assets/contacts/mail.png';
import Phone from '../../../public/assets/contacts/call.png';
import WhatsApp from '../../../public/assets/contacts/whatsapp.png';
import Telegram from '../../../public/assets/contacts/telegram.png';

const PartnersBlock = () => {
  return (
    <div id='partners' className={styles.wrapper}>
      
      <div className={styles.contactsBlock}>
        <div className={styles.bluredBg}></div>
        <div className={styles.contactContent}>
         
          <div  className={styles.contactTop}>
            <div className={styles.contactTitle}>
            Присоединяйтесь к нашим каналам 
            чтобы узнавать об изменениях системы
            </div>

            <div className={styles.messangers}>
              <Link href={`https://wa.me/${PHONE_NUMBER}`} target="_blank">
                <div className={styles.whatsapp}>
                  <Image src={WhatsApp} alt='whatsapp'/>
                  <div className={styles.whatsappTitle}>Whats app</div>
                </div>
              </Link>
              <Link href={`https://t.me/${PHONE_NUMBER}`} target="_blank">
                <div className={styles.telegram}>
                  <Image src={Telegram} alt='telegram'/>
                  <div className={styles.whatsappTitle}>Telegram</div>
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
              <div style={{background:"#DCDCDD",height:"0.5px",opacity:"16%"}}/>
              <div className={styles.mpItem}>
                <Image src={Phone} alt='phone'/>
                <div className={styles.mpTitle}>{PHONE_NUMBER}</div>
              </div>
            </div>

            <div className={styles.eqInfo}>
              ТОО «BuildTech» <br />
              Товарищество с ограниченной ответственностью «BuildTech»
              Республика Казахстан, 010000, г.Астана, ул. Керей Жанибек хандар д.5, н.п.49
              БИН 150740004919
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnersBlock;