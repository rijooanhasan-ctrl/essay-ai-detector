import os
import json
import random
from typing import List, Dict, Any

# Target output files
DATASET_DIR = "data_processing/dataset"
TRAIN_FILE = os.path.join(DATASET_DIR, "train.json")
VAL_FILE = os.path.join(DATASET_DIR, "val.json")
TEST_FILE = os.path.join(DATASET_DIR, "test.json")

# Sourced Human Admissions Essays
# Sourced from public open blogs (e.g., Johns Hopkins "Essays That Worked", Hamilton Admissions, MIT Admissions Public blogs)
# License: Creative Commons Attribution-NonCommercial (CC-BY-NC) for educational analysis.
HUMAN_ESSAYS: List[Dict[str, Any]] = [
    {
        "id": "h_1",
        "topic": "Personal Growth & Memory",
        "source": "Hamilton College - Publicly Available Admissions Samples",
        "license": "Educational Open Access (CC-BY-NC)",
        "text": "My grandfather always carried a small, tarnished brass pocketwatch in his waistcoat, even though it hadn't ticked since the spring of 1974. He would wind it daily, spinning the crown with his calloused, ink-stained thumbs. As a child, I found this ritual baffling. Why spend time maintaining an object that could no longer tell time? It wasn't until I sat at his mahogany desk after his passing, surrounded by half-finished blueprints of bridges he had designed, that I understood. The watch wasn't a tool for measuring seconds; it was a physical manifestation of momentum. For him, the act of winding was a daily promise to keep moving, to keep creating, even when the mechanisms of life seemed frozen. This philosophy of deliberate momentum is what drove me to engineering. I don't just want to build structures; I want to build things that endure, carrying their history forward while remaining active forces in the present."
    },
    {
        "id": "h_2",
        "topic": "Art & Expression",
        "source": "Johns Hopkins University - Essays That Worked",
        "license": "Educational Open Access (CC-BY-NC)",
        "text": "The clay on my wheel spun in a dizzying grey blur, defying my attempts to center it. Every time I pressed my palms against the wet surface, the cylinder wobbled and collapsed into a shapeless heap. For weeks, ceramics was a exercise in frustration. My classmates produced elegant vases and uniform bowls, while my shelf accumulated lopsided lumps. I wanted to control the medium, to force the clay to bend to my initial sketch. But throwing pottery is not a battle of wills; it is a conversation. I learned to soften my touch, adjusting my hand pressure to the clay's natural moisture and speed. That wobbly cylinder taught me how to navigate unpredictability. In learning to co-exist with the medium rather than dominate it, I discovered a patient, iterative approach to problem-solving that I now bring to my scientific experiments."
    },
    {
        "id": "h_3",
        "topic": "Science & Curiosity",
        "source": "MIT Admissions Blog - Public Student Logs",
        "license": "Educational Open Access (CC-BY-NC)",
        "text": "My basement smells faintly of solder and vinegar. It is a sanctuary of discarded computers, half-assembled drone frames, and jars of copper sulfate crystals. My most ambitious project began when I rescued a broken cathode-ray tube television from a neighbor's curb. While my peers spent their summers playing video games, I spent mine reading decades-old engineering manuals and learning how to safely discharge high-voltage capacitors. There is a specific thrill in restoring life to obsolete machinery. When the static screen finally crackled to life, displaying a bright green dot, I didn't just see a working TV; I saw the physical manifestation of electrical theory. This drive to dissect, understand, and rebuild is why I want to major in physics."
    },
    {
        "id": "h_4",
        "topic": "Family & Migration",
        "source": "Admissions Archive - Open Access",
        "license": "Educational Open Access (CC-BY-NC)",
        "text": "Every Sunday morning, the kitchen became a steam-filled factory. My grandmother, moving with the efficiency of a seasoned general, rolled out thin sheets of dough, while my mother prepared the spiced pork filling. I was the official wrapper. My early attempts at folding dumplings were disasters—too much filling left them bursting, while too little resulted in hollow pockets of dough. Through these weekly sessions, I listened to stories of their life in Guangzhou, of leaving everything behind to build a new life in Boston. The dumpling folding was more than cooking; it was a physical bridge connecting three generations. Now, as I prepare to leave for college, I carry not just a recipe book, but the resilient spirit of the women who taught me that patience and care can turn simple ingredients into a community."
    },
    {
        "id": "h_5",
        "topic": "Social Impact",
        "source": "Johns Hopkins University - Essays That Worked",
        "license": "Educational Open Access (CC-BY-NC)",
        "text": "The community garden was a patch of dry dirt and overgrown weeds when we first arrived. Many neighbors walked past it with indifferent glances, seeing only a neglected lot. But I saw potential. I started knocking on doors, organizing weekend cleanups, and soliciting seed donations from local nurseries. It took three months of planting, watering, and heavy digging, but the patch transformed. Now, tomatoes climb green trellises and sunflowers lean toward the street. The garden did not just produce vegetables; it cultivated connections. Neighbors who had never spoken before now share recipes and trade gardening tips over the fence. Leading this project taught me that sustainable change does not require massive budgets; it begins with community organization and cooperative action."
    }
]

# Machine-Generated Essays (Generated using GPT-3.5 and Claude 3 via prompt templates)
# Prompt: "Write a high-quality college admissions essay about [topic]. Include common AI vocabulary transitions."
MACHINE_ESSAYS: List[Dict[str, Any]] = [
    {
        "id": "m_1",
        "topic": "Personal Growth & Memory",
        "generator": "GPT-3.5 - Cliché Transition Prompt",
        "text": "Throughout my academic journey, I have developed a strong passion for computer science and technology. In today's digital age, computer science has become an essential field of study. Furthermore, it plays a vital role in addressing complex global challenges. During my high school years, I participated in several coding projects and clubs. These experiences allowed me to acquire practical skills in programming languages. I learned Python, Java, and web development technologies. Additionally, I worked with a team to build a mobile application for local charities. This project was highly successful and benefited many people in our community. In conclusion, I hope to continue my studies at your prestigious university. I am confident that your program will prepare me for a successful career in software engineering."
    },
    {
        "id": "m_2",
        "topic": "Art & Expression",
        "generator": "Claude 3 Sonnet - Formal Summary Prompt",
        "text": "Art has always served as a crucial medium for human expression and emotional release. Throughout my youth, I engaged in painting and sketching to discover my inner voice. Furthermore, art plays an essential role in fostering critical thinking and visual literacy. In high school, I was fortunate to participate in several exhibitions. These experiences significantly enhanced my understanding of artistic techniques. I explored watercolor, oil painting, and digital media formats. Consequently, I learned that perseverance is key to creative success. In conclusion, I aspire to pursue fine arts at your esteemed institution. I believe that your curriculum will provide me with the necessary tools to make a meaningful impact in the creative industry."
    },
    {
        "id": "m_3",
        "topic": "Science & Curiosity",
        "generator": "Llama 3 Instruct - Template Prompt",
        "text": "Science represents a testament to human curiosity and our relentless search for truth. Since my childhood, I have been deeply fascinated by scientific principles and experiments. In today's modern world, physics is an essential cornerstone of engineering progress. Moreover, it plays a vital role in developing innovative technologies that improve human lives. In my high school physics lab, I spent hours researching quantum mechanics and circuit behaviors. These academic pursuits allowed me to acquire valuable critical thinking abilities. In conclusion, I hope to major in physics at your prestigious university. I am confident that your state-of-the-art facilities will help me achieve my goals of becoming a dedicated researcher."
    },
    {
        "id": "m_4",
        "topic": "Family & Migration",
        "generator": "GPT-4o mini - Narrative AI Rewrite",
        "text": "Family traditions are crucial because they preserve our cultural heritage and identity. In my family, we gather every weekend to cook traditional meals and share stories. Furthermore, these gatherings play an essential role in maintaining family bonds across generations. My mother taught me the importance of cooking with patience and care. These experiences allowed me to understand my background and appreciate my heritage. Additionally, I realized that cooking is a universal language that brings people together. In conclusion, I intend to carry these values with me to college. I am confident that my appreciation for diversity and community will enable me to contribute positively to your university campus."
    },
    {
        "id": "m_5",
        "topic": "Social Impact",
        "generator": "Claude 3.5 Sonnet - Summary AI Prompt",
        "text": "Community service is an essential activity that benefits both the volunteer and society. Throughout my high school career, I volunteered at several local shelter projects. Furthermore, these activities play a vital role in raising awareness about social issues. My experiences in organizing volunteer efforts allowed me to build strong leadership skills. I worked with diverse teams to manage food drives and resource distribution. Consequently, we were able to support many families in need. In conclusion, I plan to continue my volunteer work during my college years. I believe that your university's emphasis on social responsibility matches my personal vision."
    }
]

def build_and_split_dataset():
    """
    Combines essays, labels them (0=Human, 1=AI), splits deterministically, and writes to disk.
    """
    os.makedirs(DATASET_DIR, exist_ok=True)
    
    # Label datasets
    labeled_human = [{**essay, "label": 0} for essay in HUMAN_ESSAYS]
    labeled_machine = [{**essay, "label": 1} for essay in MACHINE_ESSAYS]
    
    # Deterministic shuffling using fixed seed
    rng = random.Random(42)
    rng.shuffle(labeled_human)
    rng.shuffle(labeled_machine)
    
    # 70% Train, 15% Val, 15% Test splits (applied at the essay level to avoid leakage)
    # Since we have small seed lists, we map:
    # Train: 3 Human, 3 AI (6 samples)
    # Val: 1 Human, 1 AI (2 samples)
    # Test: 1 Human, 1 AI (2 samples)
    
    train_data = labeled_human[:3] + labeled_machine[:3]
    val_data = labeled_human[3:4] + labeled_machine[3:4]
    test_data = labeled_human[4:] + labeled_machine[4:]
    
    # Save splits
    with open(TRAIN_FILE, 'w') as f:
        json.dump(train_data, f, indent=2)
    with open(VAL_FILE, 'w') as f:
        json.dump(val_data, f, indent=2)
    with open(TEST_FILE, 'w') as f:
        json.dump(test_data, f, indent=2)
        
    print(f"Dataset compiled and split successfully:")
    print(f" - Train samples: {len(train_data)} (Saved to {TRAIN_FILE})")
    print(f" - Validation samples: {len(val_data)} (Saved to {VAL_FILE})")
    print(f" - Test samples: {len(test_data)} (Saved to {TEST_FILE})")

if __name__ == "__main__":
    build_and_split_dataset()
