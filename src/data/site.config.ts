// ─────────────────────────────────────────────────────────────
//  SITE CONFIG  — edit all your links and videos here
// ─────────────────────────────────────────────────────────────
 
export const CONTACT = {
  instagram : 'https://instagram.com/nex.universe',
  tiktok    : 'https://tiktok.com/@nex.universe',
  whatsapp  : 'https://wa.me/213549574454',
  email     : 'dmalphanex@gmail.com',
  telegram  : 'https://t.me/alphanex7',
}
 
export const PORTFOLIO_DRIVE =
  'https://drive.google.com/drive/folders/11v_X_-zA2yLFFQLHurYVJaxAfIz1QPKG?usp=drive_link'
 
// Converts a Google Drive share link into an embeddable URL
function driveEmbed(shareUrl: string): string {
  const match = shareUrl.match(/\/d\/([^/?]+)/)
  if (!match) return shareUrl
  return `https://drive.google.com/file/d/${match[1]}/preview`
}
 
export type VideoItem = {
  id        : string
  embedUrl  : string
  accent    : string   // subtle background tint colour
}
 
export type Category = {
  key     : string
  number  : string
  titleEn : string
  titleAr : string
  descEn  : string
  descAr  : string
  icon    : string
  videos  : VideoItem[]
}
 
export const GALLERY: Category[] = [
  {
    key    : 'talking-head',
    number : '01',
    titleEn: 'Talking Head',
    titleAr: 'توكينج هيد',
    descEn : 'Speaker-focused edits with precision cuts, grading, and cinematic flow.',
    descAr : 'مونتاج احترافي يركّز على المتحدث مع قطعات دقيقة وتلوين سينمائي.',
    icon   : '🎙',
    videos : [
      { id:'th-1', embedUrl: driveEmbed('https://drive.google.com/file/d/11gkUaYfSzxA9oKi7dguOe16vkEdkbnK2/view?usp=sharing'),   accent:'rgba(140,20,20,0.28)' },
      { id:'th-2', embedUrl: driveEmbed('https://drive.google.com/file/d/1zroxn12IFLO-sM_EkDXyk1q46Qt_IigK/view?usp=drive_link'), accent:'rgba(120,10,30,0.28)' },
      { id:'th-3', embedUrl: driveEmbed('https://drive.google.com/file/d/1VorGDMKP7CWGBBs_I7NbM_dlledMgQnp/view?usp=drive_link'),accent:'rgba(100,0,40,0.28)' },
      { id:'th-4', embedUrl: driveEmbed('https://drive.google.com/file/d/1lfEE8-Qt07yHcD1W__aqlGrE2KTPy5li/view?usp=drive_link'), accent:'rgba(130,15,10,0.28)' },
    ],
  },
  {
    key    : 'motion-graphics',
    number : '02',
    titleEn: 'Motion Graphics',
    titleAr: 'موشن جرافيك',
    descEn : 'Fluid animations and dynamic visuals that elevate every brand story.',
    descAr : 'رسوم متحركة سلسة ومؤثرات بصرية ترفع من قيمة كل قصة.',
    icon   : '✦',
    videos : [
      { id:'mg-1', embedUrl: driveEmbed('https://drive.google.com/file/d/1V6erjUniqKIvdGjk4E0oRrL3z4FwzLQQ/view?usp=drive_link'),accent:'rgba(10,20,100,0.28)' },
      { id:'mg-2', embedUrl: driveEmbed('https://drive.google.com/file/d/1gXP43Wgna7v1DrhD0YT1RRYZLZJvLSNd/view?usp=sharing'),   accent:'rgba(0,15,80,0.28)'  },
      { id:'mg-3', embedUrl: driveEmbed('https://drive.google.com/file/d/1aQ7JBnjwzT8j5scrf5iHgyiHzG8j2ykB/view?usp=drive_link'),accent:'rgba(20,0,90,0.28)'  },
      { id:'mg-4', embedUrl: driveEmbed('https://drive.google.com/file/d/1AScI5IgPFyLWbf1CtZJ4aEOYaNIXO_hM/view?usp=drive_link'),accent:'rgba(0,25,70,0.28)'  },
      { id:'mg-5', embedUrl: driveEmbed('https://drive.google.com/file/d/1A43c6mTys4pKdNNVCGqr-jZgQ0FNHkmi/view?usp=drive_link'),accent:'rgba(10,0,80,0.28)'  },
      { id:'mg-6', embedUrl: driveEmbed('https://drive.google.com/file/d/12edpOs78L73EgfljUGicst88Cjh3WSkf/view?usp=drive_link'), accent:'rgba(0,20,60,0.28)'  },
    ],
  },
  {
    key    : 'filmed-stock',
    number : '03',
    titleEn: 'Filmed / Stock',
    titleAr: 'فيديو مصوَّر',
    descEn : 'Cinematic sequences and curated footage crafted into visual poetry.',
    descAr : 'مشاهد سينمائية ولقطات مختارة تُنسج في قصائد بصرية.',
    icon   : '◈',
    videos : [
      { id:'fs-1', embedUrl: driveEmbed('https://drive.google.com/file/d/1gY0i60HWDGjwuPRQxrXHS55pWDQSIc9R/view?usp=drive_link'),accent:'rgba(35,25,0,0.28)'  },
      { id:'fs-2', embedUrl: driveEmbed('https://drive.google.com/file/d/1np0dPNWrkBApSV3yKRUu073A8iEiLCKd/view?usp=drive_link'),accent:'rgba(0,30,15,0.28)'  },
      { id:'fs-3', embedUrl: driveEmbed('https://drive.google.com/file/d/1PxtpYx4zAf_CNrFwqaztyuNa3YKEwP0T/view?usp=sharing'),   accent:'rgba(10,20,35,0.28)' },
      { id:'fs-4', embedUrl: driveEmbed('https://drive.google.com/file/d/1xracWi8jP8ZfuqMqrZKAH_GcJG6wi4Yn/view?usp=drive_link'),accent:'rgba(25,15,0,0.28)'  },
    ],
  },
]
 