import File from '../../../public/assets/information-blocks/file.png';
import Clock from '../../../public/assets/information-blocks/clock.png';
import Settings from '../../../public/assets/information-blocks/settings.png';
import Building from '../../../public/assets/information-blocks/building.png';

export const BLOCKS = [
  {
    id: 1,
    title: 'Сокращение расходов на бумагу',
    description: 'В среднем, расход меньше на 18 тонн в год',
    image: File,
  },
  {
    id: 2,
    title: 'Сокращение срока документооборота',
    description: 'Процесс ускоряется и упрощается до нескольких кликов',
    image: Clock,
  },
  {
    id: 3,
    title: 'Прозрачность всех процессов',
    description: 'В среднем, расход меньше на 18 тонн в год',
    image: Settings,
  },
  {
    id: 4,
    title: 'Эффективное управление проектами',
    description: 'Подсветка «алертов», статистика, продуманные уведомления',
    image: Building,
  },
];


export const PLAY_MARKET = 'https://play.google.com/store/apps/details?id=kz.buildtech.flutter_eqalau';