const Creators = [
  { id: 1, name: "Priya Sharma", image: "https://i.pinimg.com/736x/ed/12/80/ed128013476e144e3faf9fc3a459e7e8.jpg", bio: "I'm a passionate brand designer focused on creating meaningful visual identities that connect emotionally with users and improve brand clarity.", rating: 4.2, earn: "₹23K+", rate: "₹500/hr" },

  { id: 2, name: "Ananya Verma", image: "https://i.pinimg.com/1200x/0f/67/9c/0f679cfd4cc75ef87a6fc10a116282e9.jpg", bio: "I specialize in creative direction and modern design systems that help businesses communicate their story with simplicity and strong visual impact.", rating: 4.5, earn: "₹28K+", rate: "₹520/hr" },

  { id: 3, name: "Kavya Singh", image: "https://i.pinimg.com/736x/29/b8/2d/29b82d55569b49bfe5a102415f518689.jpg", bio: "I design user-focused experiences with clean layouts and thoughtful interactions that improve usability and create emotional engagement.", rating: 4.1, earn: "₹25K+", rate: "₹480/hr" },

  { id: 4, name: "Riya Kapoor", image: "https://i.pinimg.com/736x/41/8f/8a/418f8a46316cf0da2112c4fbafd6445f.jpg", bio: "I am a UI/UX designer who builds intuitive digital products with strong focus on simplicity, accessibility, and modern design trends.", rating: 4.6, earn: "₹30K+", rate: "₹600/hr" },

  { id: 5, name: "Aditi Gupta", image: "https://i.pinimg.com/736x/43/c3/ba/43c3bade265db3a2380eef90bd149278.jpg", bio: "Minimal design enthusiast who believes less is more, creating clean and elegant visuals that improve user experience and brand identity.", rating: 4.0, earn: "₹22K+", rate: "₹450/hr" },

  { id: 6, name: "Neha Agarwal", image: "https://i.pinimg.com/736x/e1/27/f4/e127f4e06c2c0f3b6925490e605d17cd.jpg", bio: "Motion designer crafting smooth animations and engaging visual transitions that bring static ideas to life with storytelling power.", rating: 4.3, earn: "₹27K+", rate: "₹500/hr" },

  { id: 7, name: "Sneha Yadav", image: "https://i.pinimg.com/736x/76/bd/19/76bd19770662cabb99636ecd4d2c41e1.jpg", bio: "Creative strategist helping brands grow through powerful storytelling, strong visual identity, and emotionally driven design systems.", rating: 4.7, earn: "₹40K+", rate: "₹650/hr" },

  { id: 8, name: "Pooja Mishra", image: "https://i.pinimg.com/736x/e5/1e/a8/e51ea8a414204547b5475213e9c9eea4.jpg", bio: "I focus on visual storytelling and brand communication, turning ideas into meaningful and memorable digital experiences.", rating: 4.4, earn: "₹32K+", rate: "₹550/hr" },

  { id: 9, name: "Ishita Jain", image: "https://i.pinimg.com/736x/3f/ff/61/3fff6148503856858442220d2f3a070a.jpg", bio: "Product designer dedicated to building user-friendly digital products with strong focus on usability and clean interface design.", rating: 4.2, earn: "₹26K+", rate: "₹500/hr" },

  { id: 10, name: "Meera Nair", image: "https://i.pinimg.com/736x/ee/81/24/ee8124f26d9f4050707acc28119232bb.jpg", bio: "Freelance illustrator creating unique visual artwork and illustrations that bring ideas to life through creativity and imagination.", rating: 4.5, earn: "₹35K+", rate: "₹700/hr" },

  { id: 11, name: "Simran Kaur", image: "https://i.pinimg.com/736x/8c/2b/6f/8c2b6fe842430b7b624138e1d198ad56.jpg", bio: "UI designer passionate about building modern interfaces that are visually appealing, responsive, and user-friendly across all platforms.", rating: 4.1, earn: "₹24K+", rate: "₹480/hr" },

  { id: 12, name: "Nandini Rao", image: "https://i.pinimg.com/736x/25/fe/fe/25fefe74b2d52aefb00d3197d40ed536.jpg", bio: "Design thinker focused on solving real-world problems through creative and research-driven design solutions.", rating: 4.3, earn: "₹29K+", rate: "₹520/hr" },

  { id: 13, name: "Tanya Arora", image: "https://i.pinimg.com/736x/d1/5f/4f/d15f4fce213f0326d3dc2bbe61376bd0.jpg", bio: "Brand expert helping companies build strong identities through consistent visuals and emotionally powerful design systems.", rating: 4.6, earn: "₹38K+", rate: "₹600/hr" },

  { id: 14, name: "Khushi Malhotra", image: "https://i.pinimg.com/736x/f3/65/57/f365576c6ac3f7a7c30e0ae663399172.jpg", bio: "UX researcher analyzing user behavior to create better digital experiences that improve usability and satisfaction.", rating: 4.0, earn: "₹21K+", rate: "₹450/hr" },

  { id: 15, name: "Diya Patel", image: "https://i.pinimg.com/736x/9d/cc/d6/9dccd694cb442fa39672b043efa3b0f4.jpg", bio: "Visual artist creating expressive designs that combine color, emotion, and storytelling into powerful visual compositions.", rating: 4.8, earn: "₹45K+", rate: "₹750/hr" },

  { id: 16, name: "Shreya Joshi", image: "https://i.pinimg.com/736x/bc/42/49/bc4249f5f2d3ca5b1f6f34d2b4ffc581.jpg", bio: "Creative coder and designer blending technology and design to create interactive and engaging digital experiences.", rating: 4.2, earn: "₹27K+", rate: "₹500/hr" },

  { id: 17, name: "Radhika Menon", image: "https://i.pinimg.com/736x/4a/f7/57/4af7570fbb3488f20102ee192358cce2.jpg", bio: "Digital creator focused on modern branding, social media visuals, and impactful digital content strategies.", rating: 4.5, earn: "₹33K+", rate: "₹580/hr" },

  { id: 18, name: "Aarohi Saxena", image: "https://i.pinimg.com/736x/6b/86/f3/6b86f37f89704891d5deb8efd29052f8.jpg", bio: "Modern designer creating clean, aesthetic, and functional interfaces that improve user experience and engagement.", rating: 4.1, earn: "₹25K+", rate: "₹500/hr" },

  { id: 19, name: "Muskan Choudhary", image: "https://i.pinimg.com/736x/bc/b7/2d/bcb72d4199f88292da9d0d661a75a382.jpg", bio: "UI specialist focused on building scalable design systems that ensure consistency across digital products.", rating: 4.4, earn: "₹31K+", rate: "₹600/hr" },

  { id: 20, name: "Sanya Bhatia", image: "https://i.pinimg.com/736x/e5/9b/2a/e59b2a9b5bd115b8d8f85720a834c0b6.jpg", bio: "Freelance designer delivering creative solutions for brands through thoughtful design and strategic thinking.", rating: 4.6, earn: "₹37K+", rate: "₹650/hr" },

  { id: 21, name: "Payal Srivastava", image: "https://i.pinimg.com/736x/ba/a7/34/baa734efbb6136c467b6ad7aa2e3f46b.jpg", bio: "Design artist creating visually compelling compositions that communicate ideas clearly and emotionally.", rating: 4.3, earn: "₹29K+", rate: "₹520/hr" },

  { id: 22, name: "Ritika Sharma", image: "https://i.pinimg.com/736x/09/54/77/095477c49def8b8d55b443ccebe2d632.jpg", bio: "Brand designer focused on crafting unique identities that connect deeply with audiences and build trust.", rating: 4.7, earn: "₹42K+", rate: "₹700/hr" },

  { id: 23, name: "Bhavna Tiwari", image: "https://i.pinimg.com/736x/b6/53/8e/b6538e89a1b54bf89ab0d7dbda3981be.jpg", bio: "UX/UI expert building seamless digital experiences that are intuitive, accessible, and user-friendly.", rating: 4.2, earn: "₹26K+", rate: "₹500/hr" },

  { id: 24, name: "Anushka Roy", image: "https://i.pinimg.com/1200x/1a/c4/55/1ac4550c74f2c1dc19b82264b5387f99.jpg", bio: "Creative thinker exploring innovative design ideas and turning concepts into visually engaging experiences.", rating: 4.5, earn: "₹34K+", rate: "₹600/hr" }
];

export default Creators;