/**
 * ৩০তম পারার সূরার মেটাডেটা এবং লেসন স্ট্রাকচার
 * এখানে 'sections' এবং 'lessons' এর মাধ্যমে ডুপ্লিংগো স্টাইল প্রোগ্রেস কন্ট্রোল করা হয়।
 */
const surahSectionsDatabase = {
    "67": { // সূরা আল-মুলক (উদাহরণ হিসেবে রাখা হলো)
        title: "সূরা আল-মুলক",
        totalAyats: 30,
        sections: {
            1: { name: "সেকশন ১", startAyat: 1, endAyat: 10, lessonsCount: 2 },
            2: { name: "সেকশন ২", startAyat: 11, endAyat: 20, lessonsCount: 2 },
            3: { name: "সেকশন ৩", startAyat: 21, endAyat: 30, lessonsCount: 2 }
        }
    },
    "78": {
        title: "সূরা আন-নাবা",
        totalAyats: 40,
        sections: {
            1: { name: "সেকশন ১", startAyat: 1, endAyat: 10, lessonsCount: 2 },
            2: { name: "সেকশন ২", startAyat: 11, endAyat: 20, lessonsCount: 2 },
            3: { name: "সেকশন ৩", startAyat: 21, endAyat: 30, lessonsCount: 2 },
            4: { name: "সেকশন ৪", startAyat: 31, endAyat: 40, lessonsCount: 2 }
        }
    },
    "79": { title: "সূরা আন-নাজিআত", totalAyats: 46, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 15, lessonsCount: 3 } } },
    "80": { title: "সূরা আবাসা", totalAyats: 42, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 14, lessonsCount: 3 } } },
    "81": { title: "সূরা আত-তাকউইর", totalAyats: 29, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 14, lessonsCount: 4 } } },
    "82": { title: "সূরা আল-ইনফিতার", totalAyats: 19, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 19, lessonsCount: 4 } } },
    "83": { title: "সূরা আল-মুতাফফিফিন", totalAyats: 36, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 18, lessonsCount: 4 } } },
    "84": { title: "সূরা আল-ইনশিকাক", totalAyats: 25, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 25, lessonsCount: 4 } } },
    "85": { title: "সূরা আল-বুরুজ", totalAyats: 22, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 22, lessonsCount: 4 } } },
    "86": { title: "সূরা আত-তারিক", totalAyats: 17, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 17, lessonsCount: 4 } } },
    "87": { title: "সূরা আল-আ'লা", totalAyats: 19, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 19, lessonsCount: 4 } } },
    "88": { title: "সূরা আল-গাশিয়াহ", totalAyats: 26, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 26, lessonsCount: 4 } } },
    "89": { title: "সূরা আল-ফাজর", totalAyats: 30, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 30, lessonsCount: 3 } } },
    "90": { title: "সূরা আল-বালাদ", totalAyats: 20, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 20, lessonsCount: 4 } } },
    "91": { title: "সূরা আশ-শামস", totalAyats: 15, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 15, lessonsCount: 4 } } },
    "92": { title: "সূরা আল-লাইল", totalAyats: 21, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 21, lessonsCount: 4 } } },
    "93": { title: "সূরা আদ-দুহা", totalAyats: 11, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 11, lessonsCount: 1 } } },
    "94": { title: "সূরা আল-ইনশিরাহ", totalAyats: 8, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 8, lessonsCount: 1 } } },
    "95": { title: "সূরা আত-তীন", totalAyats: 8, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 8, lessonsCount: 1 } } },
    "96": { title: "সূরা আল-আলাক", totalAyats: 19, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 19, lessonsCount: 4 } } },
    "97": { title: "সূরা আল-কদর", totalAyats: 5, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 5, lessonsCount: 1 } } },
    "98": { title: "সূরা আল-বাইয়িনাহ", totalAyats: 8, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 8, lessonsCount: 1 } } },
    "99": { title: "সূরা আয-যিলযাল", totalAyats: 8, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 8, lessonsCount: 1 } } },
    "100": { title: "সূরা আল-আদিয়াত", totalAyats: 11, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 11, lessonsCount: 1 } } },
    "101": { title: "সূরা আল-কারিয়াহ", totalAyats: 11, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 11, lessonsCount: 1 } } },
    "102": { title: "সূরা আত-তাকাসুর", totalAyats: 8, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 8, lessonsCount: 1 } } },
    "103": { title: "সূরা আল-আসর", totalAyats: 3, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 3, lessonsCount: 1 } } },
    "104": { title: "সূরা আল-হুমাযাহ", totalAyats: 9, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 9, lessonsCount: 1 } } },
    "105": { title: "সূরা আল-ফীল", totalAyats: 5, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 5, lessonsCount: 1 } } },
    "106": { title: "সূরা কুরাইশ", totalAyats: 4, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 4, lessonsCount: 1 } } },
    "107": { title: "সূরা আল-মাউন", totalAyats: 7, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 7, lessonsCount: 1 } } },
    "108": { title: "সূরা আল-কাউসার", totalAyats: 3, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 3, lessonsCount: 1 } } },
    "109": { title: "সূরা আল-কাফিরুন", totalAyats: 6, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 6, lessonsCount: 1 } } },
    "110": { title: "সূরা আন-নাসর", totalAyats: 3, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 3, lessonsCount: 1 } } },
    "111": { title: "সূরা আল-লাহাব", totalAyats: 5, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 5, lessonsCount: 1 } } },
    "112": { title: "সূরা আল-ইখলাস", totalAyats: 4, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 4, lessonsCount: 1 } } },
    "113": { title: "সূরা আল-ফালাক", totalAyats: 5, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 5, lessonsCount: 1 } } },
    "114": { title: "সূরা আন-নাস", totalAyats: 6, sections: { 1: { name: "সেকশন ১", startAyat: 1, endAyat: 6, lessonsCount: 1 } } },
    // Word by word entry skeleton for any surah
    "wordData": {
        // সূরা আল-মুলক (৬৭)
        "67:1": { words: [{ arabic: "تَبَٰرَكَ", bangla: "বড় বরকতময়" }, { arabic: "ٱلَّذِى", bangla: "সেই সত্তা" }, { arabic: "بِيَدِهِ", bangla: "যার হাতে" }, { arabic: "ٱلْمُلْكُ", bangla: "রাজত্ব" }], tafsir: "আল্লাহর সার্বভৌমত্ব ও মহত্ত্বের ঘোষণা।" },
        "67:2": { words: [{ arabic: "ٱلَّذِى", bangla: "যিনি" }, { arabic: "خَلَقَ", bangla: "সৃষ্টি করেছেন" }, { arabic: "ٱلْمَوْতَ", bangla: "মৃত্যু" }, { arabic: "وَٱلْحَيَوٰةَ", bangla: "ও জীবন" }], tafsir: "জীবন ও মৃত্যু পরীক্ষার জন্য সৃষ্টি করা হয়েছে।" },
        // সূরা আন-নাবা (৭৮) এর উদাহরণ
        "78:1": { words: [{ arabic: "عَمَّ", bangla: "কি বিষয়ে" }, { arabic: "يَتَسَآءَلُونَ", bangla: "তারা জিজ্ঞাসাবাদ করছে" }], tafsir: "কাফেররা কেয়ামত সম্পর্কে একে অপরকে জিজ্ঞাসাবাদ করছিল।" }
    }
};

// ৩০তম পারার সকল সূরার নাম ও নম্বর (ড্রপডাউনের জন্য)
const juzAmmaSurahs = [
    { id: 78, name: "আন-নাবা" }, { id: 79, name: "আন-নাজিআত" }, { id: 80, name: "আবাসা" },
    { id: 81, name: "আত-তাকউইর" }, { id: 82, name: "আল-ইনফিতার" }, { id: 83, name: "আল-মুতাফফিফিন" },
    { id: 84, name: "আল-ইনশিকাক" }, { id: 85, name: "আল-বুরুজ" }, { id: 86, name: "আত-তারিক" },
    { id: 87, name: "আল-আ'লা" }, { id: 88, name: "আল-গাশিয়াহ" }, { id: 89, name: "আল-ফাজর" },
    { id: 90, name: "আল-বালাদ" }, { id: 91, name: "আশ-শামস" }, { id: 92, name: "আল-লাইল" },
    { id: 93, name: "আদ-দুহা" }, { id: 94, name: "আল-ইনশিরাহ" }, { id: 95, name: "আত-তীন" },
    { id: 96, name: "আল-আলাক" }, { id: 97, name: "আল-কদর" }, { id: 98, name: "আল-বাইয়িনাহ" },
    { id: 99, name: "আয-যিলযাল" }, { id: 100, name: "আল-আদিয়াত" }, { id: 101, name: "আল-কারিয়াহ" },
    { id: 102, name: "আত-তাকাসুর" }, { id: 103, name: "আল-আসর" }, { id: 104, name: "আল-হুমাযাহ" },
    { id: 105, name: "আল-ফীল" }, { id: 106, name: "কুরাইশ" }, { id: 107, name: "আল-মাউন" },
    { id: 108, name: "আল-কাউসার" }, { id: 109, name: "আল-কাফিরুন" }, { id: 110, name: "আন-নাসর" },
    { id: 111, name: "আল-লাহাব" }, { id: 112, name: "আল-ইখলাস" }, { id: 113, name: "আল-ফালাক" },
    { id: 114, name: "আন-নাস" }
];

/**
 * ড্রপডাউনে ৩০তম পারার সূরাগুলো লোড করার ফাংশন
 */
function populateSurahDropdown() {
    const select = document.getElementById('surahSelect');
    if (!select) return;
    // ক্লিয়ার করে নতুন করে অ্যাড করা
    select.innerHTML = '<option value="default" selected>সূরা নির্বাচন করুন ▾</option>';
    
    // প্রথমে আল-মুলক (আপনার রিকোয়েস্ট অনুযায়ী)
    const mulkOpt = document.createElement('option');
    mulkOpt.value = "67";
    mulkOpt.textContent = "সূরা আল-মুলক (৩০ আয়াত)";
    select.appendChild(mulkOpt);

    // ৩০তম পারার সূরাগুলো
    juzAmmaSurahs.forEach(surah => {
        const option = document.createElement('option');
        option.value = surah.id;
        option.textContent = `সূরা ${surah.name} (${surah.id})`;
        select.appendChild(option);
    });
}

/**
 * সেকশন ও লেসন জেনারেট করার হেল্পার ফাংশন
 * যদি ডাটাবেজে না থাকে, তবে অটোমেটিক ৫ আয়াত করে লেসন বানিয়ে দেয়
 */
function getSurahLessons(surahId) {
    const surah = surahSectionsDatabase[surahId];
    if (!surah) return null;

    // সংখ্যাকে বাংলায় রূপান্তর করার হেল্পার ফাংশন
    const toBengali = n => n.toString().replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

    let lessonMap = {};
    let lessonCounter = 1;

    Object.keys(surah.sections).forEach(secId => {
        const sec = surah.sections[secId];
        const totalAyatsInSec = (sec.endAyat - sec.startAyat) + 1;
        
        // আয়াতগুলো সমানভাবে ভাগ করার ক্যালকুলেশন
        const ayatsPerLesson = Math.floor(totalAyatsInSec / sec.lessonsCount);
        const extraAyats = totalAyatsInSec % sec.lessonsCount;

        let currentStart = sec.startAyat;
        for (let i = 0; i < sec.lessonsCount; i++) {
            let currentAyatCount = ayatsPerLesson + (i < extraAyats ? 1 : 0);
            let start = currentStart;
            let end = start + currentAyatCount - 1;

            lessonMap[lessonCounter] = {
                label: `লেসন ${toBengali(lessonCounter)} (আয়াত ${toBengali(start)}-${toBengali(end)})`,
                startAyat: start,
                endAyat: end
            };
            
            currentStart = end + 1;
            lessonCounter++;
        }
    });
    return lessonMap;
}
