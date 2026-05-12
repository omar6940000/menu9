const { createApp } = Vue;

createApp({
  data() {
    return {
      // Loader state
      isLoading: true,
      
      // Navigation & Layout
      cartOpen: false,
      modalOpen: false,
      mobileMenuOpen: false,
      isHeaderScrolled: false,
      
      // Filtering & Search
      activeCategory: 'all',
      searchQuery: '',
      activeFilterTag: 'all',
      
      // Selected product for modal
      selectedFood: null,
      
      // Ambient Music / Sound
      isMusicPlaying: false,
      ambientAudio: null,
      
      // Cart items
      cart: [],
      
      // Categories Configuration
      categories: [
        { id: 'all', label: 'كافة الروائع', count: 9 },
        { id: 'starters', label: 'المقبلات السحابية', count: 2 },
        { id: 'mains', label: 'الأطباق الأيقونية', count: 3 },
        { id: 'drinks', label: 'إكسير الشرق', count: 2 },
        { id: 'desserts', label: 'تحف الختام', count: 2 }
      ],
      
      // Filter Tags Configuration
      filterTags: [
        { id: 'all', label: 'الجميع' },
        { id: 'signature', label: 'توقيع الشيف' },
        { id: 'gold', label: 'بلمسة الذهب ✨' },
        { id: 'vegan', label: 'نباتي صرف 🌱' },
        { id: 'organic', label: 'مكونات عضوية 🌿' }
      ],
      
      // Featured Signature Items (For the Slider)
      featuredItems: [
        {
          id: 'feat-1',
          name: 'مضلعة الغزال المدخنة بخشب العود الكمبودي',
          nameEn: 'Oasis Oud-Smoked Venison Rib',
          description: 'ضلع غزال عضوي منتقى، مطهو ببطء تحت ضغط حراري منخفض لمدة 36 ساعة، ومدخن ببخور العود الكمبودي الصافي النادر لتجربة عطرية حالمة، يقدم مع كريمة الهيل الأسود المعتق ودبس الرمان البري من جبال لبنان.',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop',
          price: 340,
          specs: { prep: '36 ساعة', temp: '68° مئوية', rarity: 'إصدار محدود', energy: '520 كالوري' }
        },
        {
          id: 'feat-2',
          name: 'سحاب الفستق والورد الجوري المتجمد',
          nameEn: 'Cryo-Pistachio & Damask Rose Cloud',
          description: 'تحفة حلويات مستقبلية تتكون من كرة كريمة الفستق الحلبي الطازجة المجمدة بالنيتروجين السائل تحت الصفر، مغلفة بغزل بنات ناصع البياض مصنوع يدوياً ومعزز بعبير ماء الورد ورقائق الذهب الصالحة للأكل، وتذوب برقة فور ملامستها لحساء التوت البري الساخن.',
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=900&auto=format&fit=crop',
          price: 140,
          specs: { prep: '18 دقيقة', temp: '-5° مئوية', rarity: 'أيقوني', energy: '310 كالوري' }
        },
        {
          id: 'feat-3',
          name: 'حمص دمشقي بكرات الذهب الطائرة',
          nameEn: 'Celestial Damascus Hummus Sphere',
          description: 'كريمة الحمص المخملية المحضرة بدقة جزيئية متطورة، مع لآلئ هلامية من زيت الزيتون البكر المعتق 12 عاماً والمطلي بالذهب الصافي عيار 24 قيراط، تقدم بجانب خبز بريوش هيدروجيني خفيف كالغيم يخبز طازجاً على البخار.',
          image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=900&auto=format&fit=crop',
          price: 120,
          specs: { prep: '15 دقيقة', temp: '4° مئوية', rarity: 'نادر جداً', energy: '240 كالوري' }
        }
      ],
      
      // Menu Items Database
      menuItems: [
        {
          id: 'item-1',
          name: 'حمص دمشقي بكرات الذهب الطائرة',
          nameEn: 'Celestial Damascus Hummus Sphere',
          category: 'starters',
          tags: ['signature', 'gold'],
          description: 'كريمة الحمص المخملية المحضرة بدقة جزيئية متطورة، مع لآلئ هلامية من زيت الزيتون البكر المعتق 12 عاماً والمطلي بالذهب الصافي عيار 24 قيراط، تقدم بجانب خبز بريوش هيدروجيني خفيف كالغيم.',
          image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=600&auto=format&fit=crop',
          price: 120,
          rating: 4.9,
          specs: { prep: '15 دقيقة', temp: '4° مئوية', rarity: 'نادر جداً', energy: '240 كالوري' },
          ingredients: ['حمص عضوي مقشور', 'طحينة السمسم الأبيض النقي', 'زيت زيتون معتق 12 عاماً', 'رقائق الذهب الصالح للأكل عيار 24 قيراط', 'خبز بريوش البخار الخفيف']
        },
        {
          id: 'item-2',
          name: 'تارتار الشمندر والمانجو السديمي',
          nameEn: 'Nebula Beetroot & Mango Tartar',
          category: 'starters',
          tags: ['vegan', 'organic'],
          description: 'توليفة منعشة ومصممة من الشمندر الأحمر المحمص ببطء والمانجو البري الطازج، مغطاة بسحابة معقمة من مستخلص زعتر البر الأردني الجاف والليمون العطري لعمق ذوقي لا ينسى.',
          image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop',
          price: 165,
          rating: 4.8,
          specs: { prep: '20 دقيقة', temp: '5° مئوية', rarity: 'موسمي فاخر', energy: '180 كالوري' },
          ingredients: ['شمندر أحمر مكرمل جزيئياً', 'مانجو استوائي طازج', 'عصير ليمون نانوي', 'زعتر بري مجفف بالتبريد', 'جذور زنجبيل بري']
        },
        {
          id: 'item-3',
          name: 'مضلعة الغزال المدخنة بخشب العود',
          nameEn: 'Oasis Oud-Smoked Venison Rib',
          category: 'mains',
          tags: ['signature'],
          description: 'ضلع غزال عضوي منتقى، مطهو ببطء تحت ضغط حراري منخفض لمدة 36 ساعة، ومدخن ببخور العود الكمبودي الصافي النادر لتجربة عطرية حالمة، يقدم مع كريمة الهيل الأسود المعتق ودبس الرمان البري من جبال لبنان.',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop',
          price: 340,
          rating: 5.0,
          specs: { prep: '36 ساعة', temp: '68° مئوية', rarity: 'إصدار محدود', energy: '520 كالوري' },
          ingredients: ['ضلع غزال طبيعي من المحميات الخاصة', 'بخور العود الكمبودي المعتق', 'مستخلص الهيل الأسود', 'دبس رمان بري عضوي', 'أوراق براعم الكزبرة المصغرة']
        },
        {
          id: 'item-4',
          name: 'هامور البحر الأحمر مع كافيار السلمون المذهب',
          nameEn: 'Red Sea Grouper with Golden Caviar',
          category: 'mains',
          tags: ['gold'],
          description: 'شريحة سمك هامور مطهو على البخار المتبل بالليمون الأسود العماني المطحون ببطء، متوج بلآلئ كافيار السلمون البري المعالج مع زيت السمسم النقي الساخن وقطع الذهب عيار 24.',
          image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=600&auto=format&fit=crop',
          price: 290,
          rating: 4.9,
          specs: { prep: '25 دقيقة', temp: '55° مئوية', rarity: 'نادر جداً', energy: '380 كالوري' },
          ingredients: ['هامور البحر الأحمر طازج صيد اليوم', 'ليمون أسود عماني بري', 'كافيار سلمون أحمر نقي', 'زيت سمسم معصور على البارد', 'أوراق الميكروجرين المصغرة مذهبة']
        },
        {
          id: 'item-5',
          name: 'كبسة النخبة المعاصرة بالبط البري',
          nameEn: 'Futuristic Wild Duck Kabsa',
          category: 'mains',
          tags: ['signature', 'organic'],
          description: 'أرز بسمتي فاخر معتق 3 سنوات ومستخلص من مرق طيور الدراج النادرة، مغلف بطبقة ثلاثية الأبعاد مقرمشة من توابل الكبسة، يقدم مع صدور بط فرنسي مطهو ببطء ومحمر بجودة عالية وفستق حلبي مذهب.',
          image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop',
          price: 245,
          rating: 4.8,
          specs: { prep: '45 دقيقة', temp: '75° مئوية', rarity: 'تحفة أيقونية', energy: '610 كالوري' },
          ingredients: ['أرز بسمتي هندي معتق مروي بالمرق المصفى', 'صدور بط فرنسي مطهوة بتقنية سوس-فيد', 'مزيج توابل كبسة سراب السرية المقطرة', 'فستق حلبي حلبي مجروش مطلي بالذهب']
        },
        {
          id: 'item-6',
          name: 'إكسير السراب المثلج بالورد الجوري',
          nameEn: 'Desert Snow Elixir',
          category: 'drinks',
          tags: ['vegan', 'organic'],
          description: 'شاي البابونج البري المقطر بالتبريد الفائق، مع رغوة الهيل والورد الجوري المصنوعة نانوياً، مبرد بفقاعات النيتروجين السائل ليتصاعد منه بخار عطري ساحر.',
          image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop',
          price: 85,
          rating: 4.7,
          specs: { prep: '8 دقائق', temp: '-10° مئوية', rarity: 'مبتكر وفريد', energy: '45 كالوري' },
          ingredients: ['أزهار البابونج البرية الطازجة', 'مستخلص ماء الورد الدمشقي العضوي', 'رغوة الهيل الهوائية النانوية الخفيفة', 'نيتروجين سائل معقم مبرد للتقديم الحسي']
        },
        {
          id: 'item-7',
          name: 'قهوة الياسمين المقطرة بالذهب',
          nameEn: 'Palmyra Liquid Gold Coffee',
          category: 'drinks',
          tags: ['signature', 'gold'],
          description: 'قهوة ياسمين فاخرة مقطرة ببطء لمدة 12 ساعة من خلال فلاتر الرمال الدافئة، تقدم في كؤوس زجاجية مطلية بالذهب مع قطرات العسل الجبلي الصافي والزعفران النقي.',
          image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
          price: 95,
          rating: 4.9,
          specs: { prep: '12 ساعة تقطير', temp: '80° مئوية', rarity: 'فاخر وحصري', energy: '20 كالوري' },
          ingredients: ['بن أرابيكا يمني جبلي نادر', 'بتلات زهور الياسمين الشامي', 'عسل سدر يمني أصلي نقي', 'زعفران سرمد الإيراني الفاخر خيوط حمراء']
        },
        {
          id: 'item-8',
          name: 'سحاب الفستق والورد الجوري المتجمد',
          nameEn: 'Cryo-Pistachio & Damask Rose Cloud',
          category: 'desserts',
          tags: ['signature'],
          description: 'تحفة حلويات مستقبلية تتكون من كرة كريمة الفستق الحلبي الطازجة المجمدة بالنيتروجين السائل تحت الصفر، مغلفة بغزل بنات ناصع البياض مصنوع يدوياً ومعزز بعبير ماء الورد ورقائق الذهب الصالحة للأكل، وتذوب برقة فور ملامستها لحساء التوت البري الساخن.',
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&auto=format&fit=crop',
          price: 140,
          rating: 5.0,
          specs: { prep: '18 دقيقة', temp: '-5° مئوية', rarity: 'أيقوني', energy: '310 كالوري' },
          ingredients: ['كريمة فستق حلبي طبيعي نانوي', 'سكر ماء الورد مغزول يدوياً كالغيم', 'مستخلص التوت البري الساخن والمكثف', 'بتلات ورد نضرة مذهبة']
        },
        {
          id: 'item-9',
          name: 'حلوى التمر الملكي المعاصر بالشوكولاتة',
          nameEn: 'The Digital Date Symphony',
          category: 'desserts',
          tags: ['organic'],
          description: 'تمر خلاص الإحساء الفاخر منتقى بعناية، محشو بزباد الهيل النقي وجبن الماعز الفرنسي المعتق، مكسو بطبقة رقيقة كالدانتيل من الشوكولاتة الداكنة البلجيكية 85% وهلام البرتقال المذهب.',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop',
          price: 110,
          rating: 4.8,
          specs: { prep: '12 دقيقة', temp: '18° مئوية', rarity: 'فاخر ومميز', energy: '220 كالوري' },
          ingredients: ['تمر خلاص الأحساء العضوي الفاخر', 'جبن ماعز كريمي فرنسي', 'شوكولاتة بلجيكية غنية بنسبة 85% كاكاو', 'مسحوق هلام البرتقال المذهب والنعناع']
        }
      ],
      
      // Specially Curated Combo Meals / Experiences
      comboOffers: [
        {
          id: 'combo-1',
          eyebrow: 'الرحلة الملكية الأيقونية',
          title: 'سيمفونية سراب لتذوق النخبة',
          description: 'رحلة حسية متكاملة مصممة لأصحاب الذوق الرفيع تأخذكم من بداية المقبلات السحابية إلى قلب الأطباق الأيقونية وتنتهي بعبير الورد المذهب مع إكسير خاص.',
          priceOld: 565,
          priceNew: 450,
          items: [
            'المقبلات: حمص دمشقي بكرات الذهب الطائرة',
            'الأطباق الرئيسية: مضلعة الغزال المدخنة بخشب العود',
            'الحلويات: حلوى التمر الملكي المعاصر بالشوكولاتة',
            'المشروبات: قهوة الياسمين المقطرة بالذهب الفاخرة'
          ]
        },
        {
          id: 'combo-2',
          eyebrow: 'الواحة الجزيئية المبتكرة',
          title: 'رحلة أكسير الحياة المستقبلية',
          description: 'مجموعة مبتكرة تدمج أساليب المطبخ الجزيئي المتطور بنكهات الشرق الساحرة والمنعشة للروح والبدن تحت تأثير البرودة الشديدة والذهب.',
          priceOld: 390,
          priceNew: 320,
          items: [
            'المقبلات: تارتار الشمندر والمانجو السديمي العضوي',
            'الأطباق الرئيسية: هامور البحر الأحمر بلمسة الزعفران والكافيار',
            'الحلويات: سحاب الفستق والورد الجوري المتجمد بالنيتروجين',
            'المشروبات: إكسير السراب المثلج بالورد الجوري العطري'
          ]
        }
      ]
    };
  },
  
  computed: {
    // Dynamic menu filtering based on category, search input, and advanced tags
    filteredMenuItems() {
      let filtered = this.menuItems;
      
      // 1. Category Filter
      if (this.activeCategory !== 'all') {
        filtered = filtered.filter(item => item.category === this.activeCategory);
      }
      
      // 2. Advanced Tag Filter
      if (this.activeFilterTag !== 'all') {
        filtered = filtered.filter(item => item.tags.includes(this.activeFilterTag));
      }
      
      // 3. Live Search Filter (Searches in Arabic title, description or English subtitle)
      if (this.searchQuery.trim() !== '') {
        const query = this.searchQuery.toLowerCase().trim();
        filtered = filtered.filter(item => {
          return item.name.toLowerCase().includes(query) || 
                 item.nameEn.toLowerCase().includes(query) || 
                 item.description.toLowerCase().includes(query);
        });
      }
      
      return filtered;
    },
    
    // Total cost in cart
    cartTotal() {
      return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    
    // Total items counter
    cartCount() {
      return this.cart.reduce((count, item) => count + item.quantity, 0);
    }
  },
  
  methods: {
    // Scroll event handler to add styling to header
    handleScroll() {
      if (window.scrollY > 50) {
        this.isHeaderScrolled = true;
      } else {
        this.isHeaderScrolled = false;
      }
    },
    
    // Category switching with GSAP transition effect
    setCategory(catId) {
      this.activeCategory = catId;
      this.animateMenuGrid();
    },
    
    // Filter tags switching
    setFilterTag(tagId) {
      this.activeFilterTag = tagId;
      this.animateMenuGrid();
    },
    
    // Trigger GSAP stagger animation on grid reload
    animateMenuGrid() {
      this.$nextTick(() => {
        gsap.fromTo('.food-card', 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
        );
      });
    },
    
    // Shopping Cart Operations (UI only)
    addToCart(item) {
      const existing = this.cart.find(cartItem => cartItem.id === item.id);
      if (existing) {
        existing.quantity++;
      } else {
        this.cart.push({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1
        });
      }
      
      // Quick haptic feedback animation on cart badge/button
      gsap.fromTo('.btn-cart-toggle', 
        { scale: 1 }, 
        { scale: 1.2, duration: 0.15, yoyo: true, repeat: 1, ease: 'power1.inOut' }
      );
    },
    
    removeFromCart(item) {
      this.cart = this.cart.filter(cartItem => cartItem.id !== item.id);
    },
    
    updateQuantity(item, delta) {
      const target = this.cart.find(cartItem => cartItem.id === item.id);
      if (target) {
        target.quantity += delta;
        if (target.quantity <= 0) {
          this.removeFromCart(item);
        }
      }
    },
    
    toggleCart() {
      this.cartOpen = !this.cartOpen;
    },
    
    // Mobile navigation toggle
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
    },
    
    // Food Details Modal Operations
    openFoodModal(item) {
      this.selectedFood = item;
      this.modalOpen = true;
    },
    
    closeFoodModal() {
      this.modalOpen = false;
    },
    
    // Ambient Music Toggle (Simulates high-end immersive experience)
    toggleMusic() {
      if (!this.ambientAudio) {
        // Create an elegant, relaxing background sound using a public synthesizer pad or royalty free ambient loop
        this.ambientAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3');
        this.ambientAudio.volume = 0.15;
        this.ambientAudio.loop = true;
      }
      
      if (this.isMusicPlaying) {
        this.ambientAudio.pause();
      } else {
        this.ambientAudio.play().catch(err => console.log('Audio auto-play prevented. User interaction required.'));
      }
      this.isMusicPlaying = !this.isMusicPlaying;
    },
    
    // Simulated luxurious Checkout Flow
    checkout() {
      if (this.cart.length === 0) return;
      
      alert('بكل سرور وفخر! تم استلام طلبك الملكي جاري إعداده بأحدث تقنيات الطهي الجزيئي والذهب. سنصنع لك تجربة فاخرة تليق بك.');
      this.cart = [];
      this.cartOpen = false;
    }
  },
  
  mounted() {
    // 1. Handle Scroll listener
    window.addEventListener('scroll', this.handleScroll);
    
    // 2. Preloader Fadeout Animation
    setTimeout(() => {
      this.isLoading = false;
      const loader = document.getElementById('preloader');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.visibility = 'hidden';
          
          // Trigger Hero entry animations with GSAP
          this.runHeroEntranceAnimations();
        }, 800);
      }
    }, 2800); // Cinematic duration to view logo and elegant loading sequence
  },
  
  unmounted() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  
  methods: {
    // Copy repeat methods to ensure perfect access
    handleScroll() {
      this.isHeaderScrolled = window.scrollY > 50;
    },
    setCategory(catId) {
      this.activeCategory = catId;
      this.animateMenuGrid();
    },
    setFilterTag(tagId) {
      this.activeFilterTag = tagId;
      this.animateMenuGrid();
    },
    animateMenuGrid() {
      this.$nextTick(() => {
        gsap.fromTo('.food-card', 
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
        );
      });
    },
    addToCart(item) {
      const existing = this.cart.find(cartItem => cartItem.id === item.id);
      if (existing) {
        existing.quantity++;
      } else {
        this.cart.push({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1
        });
      }
      gsap.fromTo('.btn-cart-toggle', 
        { scale: 1 }, 
        { scale: 1.25, duration: 0.2, yoyo: true, repeat: 1, ease: 'back.out' }
      );
    },
    removeFromCart(item) {
      this.cart = this.cart.filter(cartItem => cartItem.id !== item.id);
    },
    updateQuantity(item, delta) {
      const target = this.cart.find(cartItem => cartItem.id === item.id);
      if (target) {
        target.quantity += delta;
        if (target.quantity <= 0) {
          this.removeFromCart(item);
        }
      }
    },
    toggleCart() {
      this.cartOpen = !this.cartOpen;
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
    },
    openFoodModal(item) {
      this.selectedFood = item;
      this.modalOpen = true;
    },
    closeFoodModal() {
      this.modalOpen = false;
    },
    toggleMusic() {
      if (!this.ambientAudio) {
        // High quality relaxing ambient lounge loop
        this.ambientAudio = new Audio('https://assets.mixkit.co/music/preview/mixkit-ambient-lounge-359.mp3');
        this.ambientAudio.volume = 0.25;
        this.ambientAudio.loop = true;
      }
      
      if (this.isMusicPlaying) {
        this.ambientAudio.pause();
      } else {
        this.ambientAudio.play().catch(e => console.log('Audio interaction restriction.'));
      }
      this.isMusicPlaying = !this.isMusicPlaying;
    },
    checkout() {
      if (this.cart.length === 0) return;
      alert('مبارك! تم تسجيل حجز مائدتكم الفاخرة لتجربة "سراب" المستقبلية. جاري تجهيز الأطباق خصيصاً بلمسات الذهب والطهي الفني.');
      this.cart = [];
      this.cartOpen = false;
    },
    
    // GSAP Cinematic Entrance Animations for Hero Section
    runHeroEntranceAnimations() {
      const tl = gsap.timeline();
      
      tl.from('.header-glass', {
        y: -100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      });
      
      tl.from('.hero-badge', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.6');
      
      tl.from('.hero-title', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.6');
      
      tl.from('.hero-desc', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.6');
      
      tl.from('.hero-ctas', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.6');
      
      tl.from('.hero-visual-container', {
        scale: 0.85,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out'
      }, '-=1');
      
      // Initialize Featured Swiper Slider
      new Swiper('.swiper-container-featured', {
        loop: true,
        speed: 1000,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        effect: 'fade',
        fadeEffect: {
          crossFade: true
        },
        pagination: {
          el: '.swiper-pagination-dots',
          clickable: true,
          bulletClass: 'swiper-pagination-bullet',
          bulletActiveClass: 'swiper-pagination-bullet-active'
        },
        navigation: {
          nextEl: '.swiper-btn-next',
          prevEl: '.swiper-btn-prev',
        },
      });
      
      // Trigger subtle parallax/scroll triggers for section titles using GSAP
      gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
          },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });
      
      gsap.utils.toArray('.combo-card').forEach(card => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });
    }
  }
}).mount('#app');
