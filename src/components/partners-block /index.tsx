import Image from 'next/image';

import { PARTNERS } from './data';
import styles from './styles.module.css';

import Mail from '@/assets/contacts/mail.png';
import Phone from '@/assets/contacts/call.png';
import WhatsApp from '@/assets/contacts/whatsapp.png';
import Telegram from '@/assets/contacts/telegram.png';

const PartnersBlock = () => {
  return (
    <div id='partners' className={styles.wrapper}>
      <div className={styles.partnersBlock}>
        <div className={styles.partnersTitle}>
            Наши партнеры
        </div>
        <div className={styles.partners}>
          {PARTNERS.map(item => (
            <div key={item.id} className={styles.partner}>
              <Image src={item.image} alt={`partner-${item.id}`} />
              <div className={styles.partnerTitle}>{item.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.contactsBlock}>
        <div className={styles.bluredBg}></div>
        <div className={styles.contactContent}>
         
          <div  className={styles.contactTop}>
            <div className={styles.contactTitle}>
            Присоединяйтесь к нашим каналам 
            чтобы узнавать об изменениях системы
            </div>

            <div className={styles.messangers}>
              <div className={styles.whatsapp}>
                <Image src={WhatsApp} alt='whatsapp'/>
                <div className={styles.whatsappTitle}>Whats app</div>
              </div>

              <div className={styles.telegram}>
                <Image src={Telegram} alt='telegram'/>
                <div className={styles.whatsappTitle}>Telegram</div>
              </div>
            </div>
          </div>

          <div className={styles.contactBottom}>
            <div className={styles.mailPhone}>
              <div className={styles.mpItem}>
                <Image src={Mail} alt='mail'/>
                <div className={styles.mpTitle}>salem@e-qalau.kz</div>
              </div>
              <div style={{background:"#DCDCDD",height:"0.5px",opacity:"16%"}}/>
              <div className={styles.mpItem}>
                <Image src={Phone} alt='phone'/>
                <div className={styles.mpTitle}>+7 000 000-0000</div>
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