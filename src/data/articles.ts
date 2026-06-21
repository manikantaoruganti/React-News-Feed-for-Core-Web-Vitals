import { Article } from '../types';

const generateArticles = (count: number): Article[] => {
  const articles: Article[] = [];
  const baseDate = new Date();

  const titles = [
    "The Future of AI in Healthcare: A Deep Dive",
    "Quantum Computing Breakthroughs: What's Next?",
    "Sustainable Living: Innovations in Eco-Friendly Tech",
    "Exploring the Metaverse: Beyond Virtual Reality",
    "Cybersecurity in 2025: Emerging Threats and Solutions",
    "The Rise of Web3: Decentralizing the Internet",
    "Space Exploration: Mars Missions and Beyond",
    "Renewable Energy: Powering the Next Generation",
    "Genomic Revolution: Personalized Medicine on the Horizon",
    "Smart Cities: Integrating Technology for Urban Living",
    "The Art of Data Science: Unlocking Business Insights",
    "Robotics and Automation: Transforming Industries",
    "Blockchain Technology: Impact on Finance and Supply Chains",
    "Augmented Reality: Enhancing Our Physical World",
    "Future of Work: AI, Automation, and Human Collaboration",
    "Neuroscience Discoveries: Understanding the Human Brain",
    "Advanced Materials: Innovations Shaping Tomorrow",
    "Biotechnology: Solving Global Challenges",
    "Digital Ethics: Navigating the AI Landscape",
    "The Creator Economy: New Models for Digital Content"
  ];

  const excerpts = [
    "Recent advancements in artificial intelligence are poised to revolutionize healthcare, offering new diagnostic tools and personalized treatment plans.",
    "Scientists have made significant strides in quantum computing, bringing us closer to solving complex problems previously thought impossible.",
    "From biodegradable plastics to carbon capture technologies, new innovations are paving the way for a more sustainable future.",
    "The metaverse is rapidly evolving, promising immersive experiences that blend digital and physical realities.",
    "As cyber threats grow more sophisticated, experts are developing cutting-edge solutions to protect our digital infrastructure.",
    "Web3 aims to create a decentralized internet, giving users more control over their data and online interactions.",
    "With ambitious plans for Mars and beyond, space agencies are pushing the boundaries of human exploration.",
    "Solar, wind, and geothermal energy sources are becoming increasingly efficient, driving the global transition to renewables.",
    "The ability to edit genes is opening new avenues for treating diseases and understanding human biology.",
    "Smart cities are leveraging IoT and AI to improve urban services, from traffic management to public safety.",
    "Data science continues to be a critical field, transforming raw data into actionable insights for businesses worldwide.",
    "Robots are no longer confined to factories, with automation impacting everything from logistics to customer service.",
    "Blockchain's immutable ledger is disrupting traditional finance and creating transparent supply chains.",
    "Augmented reality applications are enhancing our daily lives, overlaying digital information onto the real world.",
    "The workplace of the future will see humans and AI collaborating to achieve unprecedented levels of productivity.",
    "New research in neuroscience is shedding light on the intricate workings of the brain, offering hope for neurological disorders.",
    "From self-healing materials to advanced composites, material science is creating the building blocks of tomorrow's tech.",
    "Biotechnology is at the forefront of addressing global challenges, including food security and disease prevention.",
    "As AI becomes more prevalent, ethical considerations surrounding its development and deployment are paramount.",
    "The creator economy empowers individuals to monetize their content and build direct relationships with their audience."
  ];

  const authors = [
    "Dr. Anya Sharma", "Prof. Ben Carter", "Dr. Chloe Davis", "Mr. David Evans", "Ms. Emily Foster",
    "Dr. Frank Green", "Ms. Grace Hall", "Mr. Henry King", "Dr. Ivy Lee", "Prof. Jack Miller"
  ];

  const authorAvatars = [
    "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1080213/pexels-photo-1080213.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1036627/pexels-photo-1036627.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1036620/pexels-photo-1036620.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1036629/pexels-photo-1036629.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  ];

  const thumbnails = [
    "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861970/pexels-photo-3861970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861971/pexels-photo-3861971.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861973/pexels-photo-3861973.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861974/pexels-photo-3861974.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861975/pexels-photo-3861975.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861976/pexels-photo-3861976.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861977/pexels-photo-3861977.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/3861978/pexels-photo-3861978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  ];

  for (let i = 0; i < count; i++) {
    const date = new Date(baseDate.getTime() - i * 24 * 60 * 60 * 1000); // Decrement date by one day
    articles.push({
      id: `article-${i + 1}`,
      title: titles[i % titles.length],
      excerpt: excerpts[i % excerpts.length],
      author: authors[i % authors.length],
      authorAvatar: authorAvatars[i % authorAvatars.length],
      thumbnail: thumbnails[i % thumbnails.length],
      date: date.toISOString().split('T')[0],
    });
  }
  return articles;
};

export const initialArticles = generateArticles(12); // Initial 12 articles
export const fetchMoreArticles = (offset: number, limit: number): Promise<Article[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newArticles = generateArticles(limit).map((article, index) => ({
        ...article,
        id: `article-${offset + index + 1}`,
        title: `(New) ${article.title}`,
        date: new Date(new Date().getTime() - (offset + index) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      }));
      resolve(newArticles);
    }, 1500); // Simulate network delay
  });
};
