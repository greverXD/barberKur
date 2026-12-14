import { defineStore } from 'pinia';
import { makeSchedule } from '@/utils/schedule';
import annaPhoto from '@/assets/two.png';
import mikhailPhoto from '@/assets/three.png';
import elenaPhoto from '@/assets/four.png';

export const useGlobalStore = defineStore('globalStore', {
  state: () => {
    const initialServices = [
      {
        moreLabel: 'Удлинённая стрижка 1',
        timeWork: '40 мин',
        text: 'Стильная стрижка для волос от 4 см, создающая объем и текстуру. Выполняется ножницами с аккуратной окантовкой триммером для элегантного образа.',
        moneyOne: '40',
        moneyTwo: '45',
      },
      {
        moreLabel: 'Удлинённая стрижка 2',
        timeWork: '60 мин',
        text: 'Креативная стрижка для средней длины волос, подчеркивающая индивидуальность. Ножницы и триммер обеспечивают четкие линии и ухоженный вид.',
        moneyOne: '50',
        moneyTwo: '55',
      },
      {
        moreLabel: 'Удлинённая стрижка 3',
        timeWork: '75 мин',
        text: 'Стрижка для длинных волос, создающая гармоничную форму. Полностью ножничная техника с финальной окантовкой для максимальной точности.',
        moneyOne: '60',
        moneyTwo: '65',
      },
      {
        moreLabel: 'Удлинённая стрижка 4',
        timeWork: '75 мин',
        text: 'Современная стрижка для волос средней и большей длины. Ножницы формируют объем, а триммер добавляет четкость для стильного результата.',
        moneyOne: '60',
        moneyTwo: '65',
      },
      {
        moreLabel: 'Удлинённая стрижка 5',
        timeWork: '75 мин',
        text: 'Эксклюзивная стрижка для длинных волос, создающая сложные текстуры. Ножничная работа с триммером для идеальной формы и аккуратности.',
        moneyOne: '60',
        moneyTwo: '65',
      },
      {
        moreLabel: 'Стрижка бороды и усов',
        timeWork: '30 мин',
        text: 'Профессиональное оформление бороды и усов с триммером и бритвой. Уходовые средства обеспечивают мягкость и ухоженный вид.',
        moneyOne: '25',
        moneyTwo: '30',
      },
      {
        moreLabel: 'Классическая мужская стрижка',
        timeWork: '45 мин',
        text: 'Аккуратная стрижка для коротких волос, идеальная для делового стиля. Машинка и ножницы создают четкий и практичный образ.',
        moneyOne: '35',
        moneyTwo: '40',
      },
      {
        moreLabel: 'Укладка волос',
        timeWork: '20 мин',
        text: 'Стайлинг волос с использованием премиум-средств для объема и фиксации. Подходит для создания яркого образа на любой случай.',
        moneyOne: '20',
        moneyTwo: '25',
      },
    ];

    const initialBarbers = [
      {
        id: 1,
        name: 'Анна Иванова',
        role: 'Топ-мастер',
        schedule: makeSchedule({
          workDays: [1, 2, 3, 4, 5],
          times: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
        }),
        img: annaPhoto,
        availableServices: [
          'Удлинённая стрижка 1',
          'Удлинённая стрижка 2',
          'Стрижка бороды и усов',
          'Укладка волос',
        ],
        bio: 'Опытный мастер с 10-летним стажем, специализируется на удлинённых стрижках.',
        reviews: [
          { id: 1, stars: 5, comment: 'Отличная стрижка, очень довольна!' },
          { id: 2, stars: 4, comment: 'Хорошая работа, рекомендую.' },
        ],
      },
      {
        id: 2,
        name: 'Михаил Петров',
        role: 'Мастер',
        schedule: makeSchedule({
          workDays: [2, 3, 4, 5, 6],
          times: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
        }),
        img: mikhailPhoto,
        availableServices: [
          'Удлинённая стрижка 3',
          'Удлинённая стрижка 4',
          'Классическая мужская стрижка',
          'Стрижка бороды и усов',
        ],
        bio: 'Мастер с вниманием к деталям, работает с любыми типами волос.',
        reviews: [
          { id: 1, stars: 3, comment: 'Неплохо, но ожидал большего.' },
        ],
      },
      {
        id: 3,
        name: 'Елена Смирнова',
        role: 'Топ-мастер',
        schedule: makeSchedule({
          workDays: [3, 4, 5, 6, 0],
          times: ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
        }),
        img: elenaPhoto,
        availableServices: [
          'Удлинённая стрижка 1',
          'Удлинённая стрижка 5',
          'Укладка волос',
          'Классическая мужская стрижка',
        ],
        bio: 'Профессионал в создании стильных образов.',
        reviews: [],
      },
    ];
    const defaultTimes = [
      '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', 
      '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'
    ];
    const savedServices = localStorage.getItem('services');
    const savedBarbers = localStorage.getItem('barbers');
    const savedBookings = localStorage.getItem('bookings');

    let barbers;
    try {
      barbers = savedBarbers ? JSON.parse(savedBarbers) : initialBarbers;
    } catch (e) {
      console.error('Error parsing savedBarbers:', e);
      barbers = initialBarbers;
    }

    return {
      selectedBlocks: [],
      selectedMaster: null,
      selectedTime: null,
      selectedDate: null,
      bookings: savedBookings ? JSON.parse(savedBookings) : [],
      bookingData: {
        email: '',
        phone: '',
        name: '',
        comment: '',
        agreement1: false,
        agreement2: false,
      },
      loginData: {
        phone: '',
        email: '',
        password: '',
      },
      barbers,
      services: savedServices ? JSON.parse(savedServices) : initialServices,
      defaultTimes,
    };
  },
  actions: {
    addSelectedBlock(block) {
      if (!this.selectedBlocks.some(b => b.moreLabel === block.moreLabel)) {
        this.selectedBlocks.push(block);
      }
    },
    removeSelectedBlock(moreLabel) {
      this.selectedBlocks = this.selectedBlocks.filter(b => b.moreLabel !== moreLabel);
    },
    clearSelectedBlocks() {
      this.selectedBlocks = [];
    },
    setSelectedMaster(master) {
      this.selectedMaster = master;
    },
    setSelectedTime(time) {
      this.selectedTime = time;
    },
    setSelectedDate(date) {
      this.selectedDate = date;
      if (!this.selectedTime) {
        const defaultTime = this.defaultTimes[0];
        this.setSelectedTime(defaultTime);
      }
    },
    clearSelectedMaster() {
      this.selectedMaster = null;
    },
    clearSelectedTime() {
      this.selectedTime = null;
    },
    clearSelectedDate() {
      this.selectedDate = null;
    },
    updateBookingData(field, value) {
      this.bookingData[field] = value;
    },
    clearBookingData() {
      this.bookingData = {
        email: '',
        phone: '',
        name: '',
        comment: '',
        agreement1: false,
        agreement2: false,
      };
    },
    updateLoginData(field, value) {
      this.loginData[field] = value;
    },
    clearLoginData() {
      this.loginData = {
        phone: '',
        email: '',
        password: '',
      };
    },
    clearAll() {
      this.selectedBlocks = [];
      this.selectedMaster = null;
      this.selectedTime = null;
      this.selectedDate = null;
      this.clearBookingData();
      this.clearLoginData();
    },
    addBooking(booking) {
      this.bookings.push(booking);
      localStorage.setItem('bookings', JSON.stringify(this.bookings));
    },
    addBarber(barber) {
      this.barbers.push(barber);
      localStorage.setItem('barbers', JSON.stringify(this.barbers));
    },
    updateBarber(updatedBarber) {
      const index = this.barbers.findIndex(b => b.id === updatedBarber.id);
      if (index !== -1) {
        this.barbers[index] = updatedBarber;
        localStorage.setItem('barbers', JSON.stringify(this.barbers));
      }
    },
    deleteBarber(id) {
      this.barbers = this.barbers.filter(b => b.id !== id);
      localStorage.setItem('barbers', JSON.stringify(this.barbers));
    },
    addService(service) {
      this.services.push(service);
      localStorage.setItem('services', JSON.stringify(this.services));
    },
    updateService(updatedService, oldMORELabel) {
      const index = this.services.findIndex(s => s.moreLabel === oldMORELabel);
      if (index !== -1) {
        this.services[index] = updatedService;
        localStorage.setItem('services', JSON.stringify(this.services));
      }
    },
    deleteService(moreLabel) {
      this.services = this.services.filter(s => s.moreLabel !== moreLabel);
      localStorage.setItem('services', JSON.stringify(this.services));
    },
    getAverageRating(masterId) {
      const master = this.barbers.find(b => b.id === masterId);
      if (!master || !master.reviews || master.reviews.length === 0) {
        return 0;
      }
      const totalStars = master.reviews.reduce((sum, review) => sum + review.stars, 0);
      const average = (totalStars / master.reviews.length).toFixed(1);
      return average;
    },
    addReview(masterId, review) {
      const master = this.barbers.find(b => b.id === masterId);
      if (master) {
        if (!master.reviews) master.reviews = [];
        master.reviews.push({
          id: master.reviews.length + 1,
          stars: review.stars,
          comment: review.comment || '',
        });
        localStorage.setItem('barbers', JSON.stringify(this.barbers));
      }
    },
    getBarberSchedule(barberId, date) {
      const master = this.barbers.find(b => b.id === barberId);
      if (!master || !date) {
        return [];
      }
      return master.schedule[date] || [];
    },
    isFullyBooked() {
      const selectedServices = this.selectedBlocks.map(block => block.moreLabel);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      let availableBarbers = this.barbers;
      if (selectedServices.length > 0) {
        availableBarbers = availableBarbers.filter(master =>
          selectedServices.every(service => master.availableServices.includes(service))
        );
      }

      for (const barber of availableBarbers) {
        for (const date in barber.schedule) {
          const scheduleDate = new Date(date);
          if (scheduleDate >= today && barber.schedule[date].length > 0) {
            return false;
          }
        }
      }

      return true;
    },
  },
});