export type QuestionType = 
  | 'true-false-not-given'
  | 'yes-no-not-given'
  | 'matching-headings'
  | 'matching-information'
  | 'matching-features'
  | 'sentence-completion'
  | 'summary-completion'
  | 'multiple-choice'
  | 'short-answer';

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  locatedInParagraph?: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  topic: string;
  level: 'A2' | 'B1' | 'B2' | 'C1';
  wordCount: number;
  readingTime: number;
  passage: string;
  questions: Question[];
  vocabulary: {
    word: string;
    definition: string;
    example: string;
  }[];
}

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'passage-1',
    title: 'The Rise of Urban Farming',
    topic: 'Environment & Agriculture',
    level: 'B2',
    wordCount: 850,
    readingTime: 12,
    passage: `The Rise of Urban Farming

A. In recent years, urban farming has emerged as a significant trend in cities worldwide. As populations continue to concentrate in metropolitan areas, the demand for fresh, locally-sourced produce has grown exponentially. Urban farming, which encompasses everything from rooftop gardens to vertical farms in abandoned warehouses, represents a revolutionary approach to food production that challenges traditional agricultural methods.

B. The concept of growing food in cities is not entirely new. During World War II, victory gardens were commonplace in urban areas across Europe and North America. However, modern urban farming differs significantly from these historical precedents. Today's urban farms employ cutting-edge technology, including hydroponics, aeroponics, and sophisticated climate control systems. These innovations allow farmers to grow crops year-round, regardless of external weather conditions, and to produce yields that far exceed those of traditional soil-based agriculture.

C. One of the primary advantages of urban farming is its potential to reduce food miles – the distance food travels from farm to consumer. In conventional agriculture, produce often travels thousands of miles before reaching supermarket shelves, resulting in significant carbon emissions and reduced nutritional value. Urban farms, by contrast, can supply fresh produce to local markets within hours of harvest, minimising environmental impact and maximising nutritional content. This proximity also allows for the cultivation of delicate crops that would not survive long-distance transportation.

D. The environmental benefits extend beyond reduced transportation. Many urban farms utilise vertical growing systems that maximise space efficiency, producing more food per square metre than traditional farms. Additionally, these facilities often incorporate sustainable practices such as rainwater harvesting, solar power generation, and the recycling of organic waste into compost. Some innovative urban farms have even integrated aquaponics systems, which combine fish farming with plant cultivation in a symbiotic relationship that minimises water usage and eliminates the need for chemical fertilisers.

E. Despite these advantages, urban farming faces several significant challenges. The high cost of urban real estate makes it difficult for farmers to acquire suitable space, particularly in city centres where land values are at a premium. Initial setup costs for advanced growing systems can also be prohibitive, requiring substantial investment in infrastructure and technology. Furthermore, urban farms must navigate complex zoning regulations and building codes that were not designed with agricultural activities in mind.

F. Another challenge lies in achieving economic viability. While urban farms can command premium prices for their ultra-fresh produce, they must compete with conventional agriculture, which benefits from economies of scale and established distribution networks. Labour costs in urban areas are typically higher than in rural regions, and the specialised knowledge required to operate advanced growing systems means that skilled workers are in high demand. Some urban farms have addressed these challenges by focusing on high-value crops such as microgreens, herbs, and specialty vegetables that justify higher price points.

G. The social impact of urban farming extends beyond food production. Community gardens and educational farms provide valuable green spaces in densely populated areas, offering residents opportunities for recreation and connection with nature. These initiatives often serve as focal points for community engagement, bringing together people from diverse backgrounds to work towards common goals. Educational programmes associated with urban farms teach children and adults about nutrition, sustainability, and the origins of their food, fostering greater environmental awareness.

H. Looking ahead, the future of urban farming appears promising. Advances in LED lighting technology have made indoor farming more energy-efficient, while artificial intelligence and automation are reducing labour costs and improving crop management. Some experts predict that urban farms will become increasingly integrated into building design, with residential and commercial structures incorporating food production as a standard feature. As climate change continues to threaten traditional agriculture, urban farming may prove essential in ensuring food security for growing urban populations.`,
    questions: [
      {
        id: 'q1',
        type: 'true-false-not-given',
        question: 'Victory gardens during World War II used the same technology as modern urban farms.',
        answer: 'FALSE',
        explanation: 'Paragraph B states that "modern urban farming differs significantly from these historical precedents" and mentions that today\'s farms use "cutting-edge technology".',
        locatedInParagraph: 'B',
      },
      {
        id: 'q2',
        type: 'true-false-not-given',
        question: 'Urban farms can grow crops throughout the entire year.',
        answer: 'TRUE',
        explanation: 'Paragraph B explicitly states that innovations "allow farmers to grow crops year-round, regardless of external weather conditions".',
        locatedInParagraph: 'B',
      },
      {
        id: 'q3',
        type: 'true-false-not-given',
        question: 'All urban farms use aquaponics systems.',
        answer: 'FALSE',
        explanation: 'Paragraph D mentions that "some innovative urban farms" use aquaponics, not all of them.',
        locatedInParagraph: 'D',
      },
      {
        id: 'q4',
        type: 'matching-headings',
        question: 'Choose the correct heading for Paragraph C',
        options: [
          'i. The cost challenges of urban farming',
          'ii. Reducing transportation and environmental impact',
          'iii. Historical context of city agriculture',
          'iv. Technology in modern farming',
        ],
        answer: 'ii',
        explanation: 'Paragraph C focuses on reducing food miles and the environmental benefits of local production.',
        locatedInParagraph: 'C',
      },
      {
        id: 'q5',
        type: 'sentence-completion',
        question: 'Urban farms must compete with conventional agriculture which has advantages in _____ and established distribution networks.',
        answer: 'economies of scale',
        explanation: 'Paragraph F states that conventional agriculture "benefits from economies of scale and established distribution networks".',
        locatedInParagraph: 'F',
      },
      {
        id: 'q6',
        type: 'multiple-choice',
        question: 'According to the passage, what is one way urban farms have addressed economic challenges?',
        options: [
          'A. By reducing labour costs',
          'B. By focusing on high-value specialty crops',
          'C. By expanding to rural areas',
          'D. By eliminating technology costs',
        ],
        answer: 'B',
        explanation: 'Paragraph F mentions that some farms "have addressed these challenges by focusing on high-value crops such as microgreens, herbs, and specialty vegetables".',
        locatedInParagraph: 'F',
      },
      {
        id: 'q7',
        type: 'yes-no-not-given',
        question: 'The author believes urban farming will replace traditional agriculture completely.',
        answer: 'NOT GIVEN',
        explanation: 'While the passage discusses the benefits and future of urban farming, it never states or implies that it will completely replace traditional agriculture.',
        locatedInParagraph: 'H',
      },
      {
        id: 'q8',
        type: 'short-answer',
        question: 'What two types of advanced growing systems are mentioned in Paragraph B? (Write NO MORE THAN TWO WORDS for each)',
        answer: 'hydroponics, aeroponics',
        explanation: 'Paragraph B explicitly mentions "hydroponics, aeroponics, and sophisticated climate control systems".',
        locatedInParagraph: 'B',
      },
    ],
    vocabulary: [
      {
        word: 'exponentially',
        definition: 'at a very fast rate',
        example: 'The demand for organic food has grown exponentially in recent years.',
      },
      {
        word: 'encompasses',
        definition: 'includes or contains',
        example: 'The course encompasses all aspects of business management.',
      },
      {
        word: 'precedents',
        definition: 'earlier examples or models',
        example: 'There are few precedents for this type of legislation.',
      },
      {
        word: 'symbiotic',
        definition: 'mutually beneficial relationship',
        example: 'The two companies formed a symbiotic partnership.',
      },
      {
        word: 'prohibitive',
        definition: 'so expensive as to prevent use',
        example: 'The cost of housing in the city centre is prohibitive for most people.',
      },
    ],
  },
  {
    id: 'passage-2',
    title: 'The Science of Sleep',
    topic: 'Health & Psychology',
    level: 'B2',
    wordCount: 820,
    readingTime: 11,
    passage: `The Science of Sleep

A. Sleep is one of the most fundamental biological processes, yet it remains one of the least understood aspects of human physiology. Every night, we spend approximately one-third of our lives in this altered state of consciousness, during which our brains remain remarkably active. Recent advances in neuroscience have begun to unravel the mysteries of sleep, revealing its crucial role in memory consolidation, emotional regulation, and physical health.

B. The sleep cycle consists of several distinct stages, each characterised by different patterns of brain activity. Non-rapid eye movement (NREM) sleep comprises three stages, progressing from light sleep to deep sleep. During these stages, brain waves slow down, body temperature drops, and heart rate decreases. The final stage, rapid eye movement (REM) sleep, is when most dreaming occurs. In this phase, brain activity increases to levels similar to waking consciousness, while the body experiences temporary paralysis to prevent us from acting out our dreams.

C. One of sleep's most important functions is memory consolidation. During sleep, particularly during deep NREM sleep, the brain processes and stores information acquired during waking hours. Studies have shown that students who sleep after learning new material perform significantly better on tests than those who stay awake. This process involves the transfer of memories from the hippocampus, where they are initially stored, to the cortex for long-term retention. Sleep deprivation can severely impair this process, leading to difficulties in learning and memory formation.

D. Sleep also plays a vital role in emotional regulation. Research has demonstrated that adequate sleep helps maintain emotional stability and resilience. During REM sleep, the brain processes emotional experiences, helping to reduce the intensity of negative emotions associated with difficult memories. This is why people often report feeling better about problems after "sleeping on it". Conversely, sleep deprivation can lead to increased emotional reactivity, irritability, and difficulty managing stress.

E. The physical health benefits of sleep are equally significant. During deep sleep, the body releases growth hormones that facilitate tissue repair and muscle growth. The immune system also strengthens during sleep, producing cytokines that help fight infection and inflammation. Chronic sleep deprivation has been linked to numerous health problems, including obesity, diabetes, cardiovascular disease, and weakened immune function. Studies have shown that people who consistently sleep less than six hours per night have a significantly higher risk of developing these conditions.

F. Despite the clear importance of sleep, modern society faces an epidemic of sleep deprivation. The widespread use of electronic devices, particularly before bedtime, has been identified as a major contributor to this problem. The blue light emitted by smartphones, tablets, and computers suppresses the production of melatonin, a hormone that regulates the sleep-wake cycle. Additionally, the stimulating content available on these devices can make it difficult for the brain to wind down and prepare for sleep.

G. Work schedules and social obligations also contribute to insufficient sleep. Many people sacrifice sleep to meet work deadlines or maintain social relationships, not realising the long-term consequences of this behaviour. The concept of "social jet lag" describes the misalignment between biological sleep needs and social schedules, particularly affecting people who must wake early for work despite their natural tendency to stay up late.

H. Improving sleep quality requires a multifaceted approach. Sleep experts recommend maintaining a consistent sleep schedule, even on weekends, to regulate the body's internal clock. Creating a sleep-conducive environment – cool, dark, and quiet – is essential. Avoiding caffeine and alcohol in the hours before bedtime, engaging in regular physical activity, and establishing a relaxing bedtime routine can all contribute to better sleep. For those struggling with persistent sleep problems, cognitive behavioural therapy for insomnia (CBT-I) has proven highly effective, often more so than sleeping medications.`,
    questions: [
      {
        id: 'q1',
        type: 'true-false-not-given',
        question: 'Scientists now fully understand all aspects of sleep.',
        answer: 'FALSE',
        explanation: 'Paragraph A states that sleep "remains one of the least understood aspects of human physiology".',
        locatedInParagraph: 'A',
      },
      {
        id: 'q2',
        type: 'true-false-not-given',
        question: 'The body is completely still during REM sleep.',
        answer: 'FALSE',
        explanation: 'Paragraph B mentions "temporary paralysis" during REM sleep, but this is to prevent acting out dreams, not complete stillness.',
        locatedInParagraph: 'B',
      },
      {
        id: 'q3',
        type: 'matching-information',
        question: 'Which paragraph discusses the impact of technology on sleep?',
        answer: 'F',
        explanation: 'Paragraph F specifically addresses electronic devices and blue light affecting sleep.',
        locatedInParagraph: 'F',
      },
      {
        id: 'q4',
        type: 'sentence-completion',
        question: 'During sleep, memories are transferred from the hippocampus to the _____ for long-term storage.',
        answer: 'cortex',
        explanation: 'Paragraph C states "the transfer of memories from the hippocampus...to the cortex for long-term retention".',
        locatedInParagraph: 'C',
      },
      {
        id: 'q5',
        type: 'multiple-choice',
        question: 'According to the passage, what is the most effective treatment for chronic insomnia?',
        options: [
          'A. Sleeping medications',
          'B. Cognitive behavioural therapy',
          'C. Avoiding all electronic devices',
          'D. Taking melatonin supplements',
        ],
        answer: 'B',
        explanation: 'Paragraph H states that CBT-I "has proven highly effective, often more so than sleeping medications".',
        locatedInParagraph: 'H',
      },
      {
        id: 'q6',
        type: 'summary-completion',
        question: 'Sleep deprivation can lead to health problems including obesity, diabetes, and _____ disease.',
        answer: 'cardiovascular',
        explanation: 'Paragraph E lists "obesity, diabetes, cardiovascular disease" as health problems linked to sleep deprivation.',
        locatedInParagraph: 'E',
      },
    ],
    vocabulary: [
      {
        word: 'consolidation',
        definition: 'the process of making something stronger or more solid',
        example: 'Memory consolidation occurs during sleep.',
      },
      {
        word: 'resilience',
        definition: 'the ability to recover quickly from difficulties',
        example: 'Building emotional resilience helps people cope with stress.',
      },
      {
        word: 'cytokines',
        definition: 'proteins that regulate immune responses',
        example: 'The body produces cytokines to fight infection.',
      },
      {
        word: 'suppresses',
        definition: 'prevents or inhibits',
        example: 'Blue light suppresses melatonin production.',
      },
      {
        word: 'multifaceted',
        definition: 'having many different aspects',
        example: 'Climate change is a multifaceted problem requiring various solutions.',
      },
    ],
  },
  {
    id: 'passage-3',
    title: 'The History of Chocolate',
    topic: 'History & Culture',
    level: 'B1',
    wordCount: 750,
    readingTime: 10,
    passage: `The History of Chocolate

A. Chocolate, one of the world's most beloved treats, has a rich history spanning thousands of years. The story begins in ancient Mesoamerica, where the Olmec, Maya, and Aztec civilisations cultivated cacao trees and consumed chocolate in liquid form. Unlike the sweet confection we know today, ancient chocolate was a bitter beverage, often mixed with spices, chilli peppers, and cornmeal. It was considered so valuable that cacao beans were used as currency and reserved for royalty, priests, and warriors.

B. The Maya civilisation, which flourished between 250 and 900 CE, developed sophisticated methods for processing cacao. They roasted the beans, ground them into paste, and mixed the paste with water, creating a frothy drink called "xocolatl". This beverage played a central role in religious ceremonies and was believed to have divine properties. The Maya also used cacao in marriage ceremonies and as offerings to their gods, demonstrating its cultural and spiritual significance.

C. When Spanish conquistadors arrived in the Americas in the early 16th century, they encountered chocolate for the first time. Hernán Cortés, who led the Spanish conquest of the Aztec Empire, recognised the value placed on cacao by the indigenous people. He brought cacao beans back to Spain in 1528, introducing chocolate to Europe. Initially, the Spanish kept chocolate a closely guarded secret, enjoying it exclusively in the royal court for nearly a century.

D. The Spanish modified the traditional recipe by adding sugar and heating the mixture, creating a sweeter version that appealed to European tastes. As chocolate's popularity grew, it spread throughout Europe, reaching Italy, France, and eventually England. By the 17th century, chocolate houses had become fashionable gathering places for the wealthy elite, similar to the coffee houses that were emerging during the same period. These establishments served hot chocolate as a luxury beverage, and membership was often restricted to the upper classes.

E. The Industrial Revolution brought significant changes to chocolate production. In 1828, Dutch chemist Coenraad van Houten invented a hydraulic press that could extract cocoa butter from roasted cacao beans, leaving behind a dry cake that could be pulverised into cocoa powder. This innovation made chocolate more affordable and easier to produce. Van Houten also developed a process called "Dutching", which treated cocoa with alkaline salts to reduce bitterness and darken the colour.

F. The creation of solid chocolate bars came in 1847 when British chocolatier Joseph Fry discovered that mixing cocoa powder, sugar, and cocoa butter created a mouldable paste. This breakthrough led to the mass production of chocolate bars. In 1875, Swiss chocolatier Daniel Peter added condensed milk to chocolate, inventing milk chocolate. Another Swiss innovator, Rodolphe Lindt, developed the conching process in 1879, which involved prolonged grinding and mixing to create smoother, more refined chocolate.

G. The 20th century saw chocolate transform from a luxury item into an everyday treat accessible to people of all social classes. Major chocolate companies like Cadbury, Nestlé, and Hershey's expanded production and developed new products, including chocolate-covered candies, chocolate chips, and various filled chocolates. Marketing campaigns and improved distribution networks made chocolate available worldwide, cementing its place in global popular culture.

H. Today, the chocolate industry faces new challenges and opportunities. Concerns about sustainability, fair trade practices, and the environmental impact of cacao farming have led to increased demand for ethically sourced chocolate. Climate change threatens cacao production in traditional growing regions, prompting research into disease-resistant varieties and alternative growing locations. Despite these challenges, chocolate remains one of the world's most popular foods, with global consumption continuing to rise year after year.`,
    questions: [
      {
        id: 'q1',
        type: 'true-false-not-given',
        question: 'Ancient Mesoamerican chocolate was sweet like modern chocolate.',
        answer: 'FALSE',
        explanation: 'Paragraph A states that ancient chocolate was "a bitter beverage" unlike the sweet confection we know today.',
        locatedInParagraph: 'A',
      },
      {
        id: 'q2',
        type: 'true-false-not-given',
        question: 'Cacao beans were used as money in ancient times.',
        answer: 'TRUE',
        explanation: 'Paragraph A explicitly states that "cacao beans were used as currency".',
        locatedInParagraph: 'A',
      },
      {
        id: 'q3',
        type: 'matching-information',
        question: 'Which paragraph mentions the invention of milk chocolate?',
        answer: 'F',
        explanation: 'Paragraph F states that Daniel Peter "added condensed milk to chocolate, inventing milk chocolate".',
        locatedInParagraph: 'F',
      },
      {
        id: 'q4',
        type: 'sentence-completion',
        question: 'Hernán Cortés brought cacao beans to Spain in _____.',
        answer: '1528',
        explanation: 'Paragraph C states "He brought cacao beans back to Spain in 1528".',
        locatedInParagraph: 'C',
      },
      {
        id: 'q5',
        type: 'multiple-choice',
        question: 'What did Coenraad van Houten invent?',
        options: [
          'A. Milk chocolate',
          'B. Chocolate bars',
          'C. A hydraulic press for cocoa',
          'D. The conching process',
        ],
        answer: 'C',
        explanation: 'Paragraph E states that van Houten "invented a hydraulic press that could extract cocoa butter".',
        locatedInParagraph: 'E',
      },
      {
        id: 'q6',
        type: 'short-answer',
        question: 'What process did Rodolphe Lindt develop? (Write NO MORE THAN TWO WORDS)',
        answer: 'conching process',
        explanation: 'Paragraph F mentions that Lindt "developed the conching process in 1879".',
        locatedInParagraph: 'F',
      },
    ],
    vocabulary: [
      {
        word: 'cultivated',
        definition: 'grew and cared for plants',
        example: 'Ancient civilisations cultivated cacao trees for chocolate production.',
      },
      {
        word: 'confection',
        definition: 'a sweet food item',
        example: 'The bakery sells various confections including cakes and pastries.',
      },
      {
        word: 'conquistadors',
        definition: 'Spanish conquerors of the Americas',
        example: 'The conquistadors brought many new foods back to Europe.',
      },
      {
        word: 'pulverised',
        definition: 'ground into fine powder',
        example: 'The beans were pulverised into a fine cocoa powder.',
      },
      {
        word: 'mouldable',
        definition: 'able to be shaped',
        example: 'The mixture became mouldable when heated.',
      },
    ],
  },
];

export const READING_TOPICS = [
  'Environment & Agriculture',
  'Health & Psychology',
  'History & Culture',
  'Technology & Innovation',
  'Education & Society',
  'Science & Nature',
  'Business & Economics',
  'Arts & Entertainment',
];

export const QUESTION_TYPE_NAMES: Record<QuestionType, string> = {
  'true-false-not-given': 'True/False/Not Given',
  'yes-no-not-given': 'Yes/No/Not Given',
  'matching-headings': 'Matching Headings',
  'matching-information': 'Matching Information',
  'matching-features': 'Matching Features',
  'sentence-completion': 'Sentence Completion',
  'summary-completion': 'Summary Completion',
  'multiple-choice': 'Multiple Choice',
  'short-answer': 'Short Answer',
};
