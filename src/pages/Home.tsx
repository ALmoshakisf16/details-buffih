import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, CalendarDays, ChevronDown, MapPin, Users } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { siteConfig } from '../config'
import { createWhatsAppUrl } from '../lib/whatsapp'
import '../App.css'

gsap.registerPlugin(ScrollTrigger)

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.898 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 36 32" fill="none" aria-hidden="true">
      <path d="M5 17h26c0 7-5.2 11-13 11S5 24 5 17Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M2 17h32M12 12c-2.5-2.6 2.5-4.2 0-7M20 12c-2.5-2.6 2.5-4.2 0-7M12 29h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

const services = [
  {
    title: 'عزائم البيوت',
    text: 'طلب بوفيه حسب نوع المناسبة وعدد الضيوف، مع تنسيق التفاصيل مسبقًا.',
  },
  {
    title: 'مناسبات الشركات',
    text: 'جهّز تفاصيل الموعد والموقع والعدد، وناقش التجهيز المناسب لفريقك.',
  },
  {
    title: 'الحفلات والتخرج',
    text: 'اختر الأصناف وأسلوب التقديم المتاحين بالاتفاق قبل تأكيد الحجز.',
  },
]

const storySteps = [
  {
    title: 'عرّفنا على مناسبتك',
    text: 'نوع المناسبة، الإمارة، التاريخ وعدد الضيوف؛ أربع تفاصيل تكفي لبدء طلب واضح.',
    image: '/images/caterer-900.webp',
    alt: 'صورة توضيحية لموظف تقديم في بوفيه',
  },
  {
    title: 'ناقش القائمة والتجهيز',
    text: 'اسأل عن الأصناف وخيارات التقديم المتاحة لمناسبتك، وأخبرنا بأي متطلبات غذائية مهمة.',
    image: '/images/salads-900.webp',
    alt: 'صورة توضيحية لأطباق سلطات ملونة للبوفيه',
  },
  {
    title: 'راجع السعر ثم أكّد',
    text: 'تصلك التفاصيل وعرض السعر في واتساب. يصبح الحجز مؤكدًا فقط بعد الاتفاق على التفاصيل.',
    image: '/images/elegant-buffet-900.webp',
    alt: 'صورة توضيحية لطاولة بوفيه مرتبة',
  },
]

const faqs = [
  {
    question: 'كيف أحصل على السعر؟',
    answer: 'يعتمد السعر على الأصناف المختارة وعدد الضيوف والموقع ومتطلبات التجهيز. أرسل التفاصيل عبر النموذج لتبدأ محادثة واتساب وطلب عرض سعر مناسب.',
  },
  {
    question: 'هل إرسال الطلب يعني تأكيد الحجز؟',
    answer: 'لا. إرسال الطلب هو بداية للاستفسار فقط. يتأكد الحجز بعد التحقق من التوفر والاتفاق على القائمة والسعر والتفاصيل في واتساب.',
  },
  {
    question: 'ماذا أفعل إذا كان لدى ضيوفي حساسية غذائية؟',
    answer: 'اذكر نوع الحساسية أو المتطلبات الغذائية في ملاحظاتك قبل تأكيد الطلب، واسأل عن المكونات وإمكانية توفير البدائل. لا تعتمد على افتراض توفر صنف معين.',
  },
  {
    question: 'ما مناطق الخدمة داخل الإمارات؟',
    answer: 'اختر الإمارة من النموذج، ويُتحقق من توفر الخدمة والتوصيل حسب الموقع والموعد عند التواصل.',
  },
]

export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  const [activeStory, setActiveStory] = useState(0)
  const [showMobileCta, setShowMobileCta] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const lastScroll = useRef(0)
  const whatsappUrl = createWhatsAppUrl(siteConfig.defaultMessage)

  useEffect(() => {
    const hero = document.querySelector('.hero')
    if (!hero) return
    const observer = new IntersectionObserver(
      ([entry]) => setShowMobileCta(!entry.isIntersecting),
      { threshold: 0.08 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY
      setScrolled(current > 48)
      setHeaderHidden(current > 180 && current > lastScroll.current + 4)
      if (current < lastScroll.current - 4 || current <= 180) setHeaderHidden(false)
      lastScroll.current = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-title-line > span', {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
        })
        gsap.from('.hero-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.45,
          ease: 'power2.out',
        })
        gsap.to('.hero-media', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
        gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
          gsap.from(element, {
            y: 44,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })
        gsap.utils.toArray<HTMLElement>('.story-step').forEach((step, index) => {
          ScrollTrigger.create({
            trigger: step,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => setActiveStory(index),
            onEnterBack: () => setActiveStory(index),
          })
        })
      })
    }, root)
    return () => {
      media.revert()
      context.revert()
    }
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const dateValue = String(data.get('date') || '')
    const formattedDate = dateValue
      ? new Intl.DateTimeFormat('ar-AE', { dateStyle: 'long' }).format(new Date(`${dateValue}T12:00:00`))
      : ''
    const message = [
      'مرحبًا، أود طلب عرض سعر لبوفيه مناسبة:',
      `• نوع المناسبة: ${data.get('eventType')}`,
      `• الإمارة: ${data.get('emirate')}`,
      `• التاريخ: ${formattedDate}`,
      `• عدد الضيوف: ${data.get('guests')}`,
      data.get('notes') ? `• ملاحظات: ${data.get('notes')}` : '',
      '',
      'أرجو التواصل معي لمعرفة التوفر والتفاصيل. شكرًا.',
    ].filter(Boolean).join('\n')

    setFormStatus('تم تجهيز طلبك. جارٍ فتح واتساب…')
    const url = createWhatsAppUrl(message)
    const opened = window.open(url, '_blank', 'noopener,noreferrer')
    if (!opened) window.location.assign(url)
  }

  const today = (() => {
    const date = new Date()
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
    return date.toISOString().split('T')[0]
  })()

  return (
    <div className="page" ref={root} id="top">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${headerHidden ? 'is-hidden' : ''}`}>
        <a className="brand" href="#top" aria-label={`${siteConfig.businessName}، العودة للبداية`}>
          <BrandMark />
          <span>{siteConfig.businessName}</span>
        </a>
        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <a href="#services">الخدمات</a>
          <a href="#menu">الأصناف</a>
          <a href="#how">طريقة الطلب</a>
          <a href="#faq">الأسئلة</a>
        </nav>
        <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={19} />
          <span>واتساب</span>
        </a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <picture className="hero-media">
            <source media="(max-width: 767px)" srcSet="/images/buffet-hero-800.webp" />
            <img src="/images/buffet-hero-1600.webp" alt="صورة توضيحية لأصناف متنوعة على طاولة بوفيه" fetchPriority="high" />
          </picture>
          <div className="hero-shade" />
          <span className="hero-photo-note">صور توضيحية للتقديم</span>
          <div className="hero-side-label" aria-hidden="true">ضيافة • بوفيه • مناسبات</div>
          <div className="hero-content shell">
            <p className="hero-kicker hero-reveal">بوفيهات للمناسبات <span>•</span> في الإمارات</p>
            <h1 id="hero-title">
              <span className="hero-title-line"><span>بوفيه يليق</span></span>
              <span className="hero-title-line accent-line"><span>بعزيمتك.</span></span>
            </h1>
            <p className="hero-description hero-reveal">أخبرنا عن مناسبتك وعدد ضيوفك، وابدأ محادثة مباشرة لمعرفة الأصناف المتاحة وعرض السعر.</p>
            <div className="hero-actions hero-reveal">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon />
                <span>اطلب عرض السعر على واتساب</span>
              </a>
              <a className="text-link light-link" href="#quote">جهّز تفاصيل طلبك <ArrowLeft size={19} /></a>
            </div>
            <p className="hero-assurance hero-reveal">بدون تسجيل <span>•</span> بدون دفع عبر الصفحة <span>•</span> أنت ترسل الرسالة بنفسك</p>
          </div>
          <a className="scroll-cue" href="#services" aria-label="انتقل إلى الخدمات"><span /></a>
        </section>

        <section className="services-section shell section-space" id="services" aria-labelledby="services-title">
          <div className="section-intro reveal">
            <p className="section-label">لكل مناسبة تفاصيلها</p>
            <h2 id="services-title">ابدأ بما تحتاجه،<br />لا بقائمة طويلة.</h2>
            <p>صفحة واحدة واضحة تختصر الطريق من مشاهدة الإعلان إلى إرسال تفاصيل مناسبتك.</p>
          </div>
          <div className="services-list">
            {services.map((service, index) => (
              <article className="service-row reveal" key={service.title}>
                <span className="service-index">0{index + 1}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
                <a href="#quote" aria-label={`اطلب تفاصيل ${service.title}`}><ArrowLeft /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="menu-section section-space" id="menu" aria-labelledby="menu-title">
          <div className="shell menu-heading reveal">
            <div>
              <p className="section-label">من المقبلات إلى الضيافة</p>
              <h2 id="menu-title">صورة تقرّب الفكرة.<br />والاختيار يتم معك.</h2>
            </div>
            <p>استعرض أسلوب التقديم، ثم اسأل عن الأصناف المتوفرة لمناسبتك وتاريخك.</p>
          </div>
          <div className="menu-gallery shell-wide" aria-label="صور توضيحية للبوفيه">
            <figure className="menu-item reveal">
              <div className="menu-image"><img src="/images/buffet-table-1000.webp" srcSet="/images/buffet-table-640.webp 640w, /images/buffet-table-1000.webp 1000w" sizes="(max-width: 767px) 82vw, 33vw" alt="صورة توضيحية لتشكيلة مقبلات وسندويتشات" loading="lazy" decoding="async" /></div>
              <figcaption><span>المقبلات والمشاركة</span><small>أصناف تُتفق حسب الطلب</small></figcaption>
            </figure>
            <figure className="menu-item reveal">
              <div className="menu-image"><img src="/images/salads-900.webp" alt="صورة توضيحية لسلطات ملونة" loading="lazy" decoding="async" /></div>
              <figcaption><span>السلطات والأطباق الباردة</span><small>اسأل عن المتاح لمناسبتك</small></figcaption>
            </figure>
            <figure className="menu-item reveal">
              <div className="menu-image"><img src="/images/elegant-buffet-900.webp" alt="صورة توضيحية لتنسيق طاولة بوفيه" loading="lazy" decoding="async" /></div>
              <figcaption><span>تنسيق طاولة البوفيه</span><small>التجهيز حسب الاتفاق</small></figcaption>
            </figure>
          </div>
          <p className="image-disclaimer shell">الصور توضيحية وليست قائمة ثابتة؛ الأصناف والتجهيزات والتوفر تُحدد عند الطلب.</p>
        </section>

        <section className="story-section" id="how" aria-labelledby="story-title">
          <div className="story-heading shell reveal">
            <p className="section-label">من الفكرة إلى التأكيد</p>
            <h2 id="story-title">ثلاث خطوات.<br />ومحادثة واحدة.</h2>
          </div>
          <div className="story-layout shell">
            <div className="story-media" aria-live="polite">
              {storySteps.map((step, index) => (
                <img className={activeStory === index ? 'is-active' : ''} key={step.image} src={step.image} alt={activeStory === index ? step.alt : ''} loading="lazy" decoding="async" />
              ))}
              <span className="story-counter">0{activeStory + 1} / 03</span>
            </div>
            <div className="story-steps">
              {storySteps.map((step, index) => (
                <article className={`story-step ${activeStory === index ? 'is-active' : ''}`} key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-section" id="quote" aria-labelledby="quote-title">
          <div className="quote-layout shell section-space">
            <div className="quote-copy reveal">
              <p className="section-label">طلبك يبدأ هنا</p>
              <h2 id="quote-title">جهّز رسالتك<br />في أقل من دقيقة.</h2>
              <p>املأ التفاصيل الأساسية، وسنحولها إلى رسالة واتساب مرتبة تراجعها قبل إرسالها.</p>
              <div className="privacy-note">
                <span className="privacy-line" />
                <p>لا تُحفظ بياناتك في هذه الصفحة ولا تُرسل إلى خادم. تنتقل التفاصيل إلى واتساب فقط عند المتابعة، ولا تُرسل الرسالة إلا بضغطك على إرسال داخل واتساب.</p>
              </div>
            </div>
            <form className="quote-form reveal" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  <span>نوع المناسبة</span>
                  <select name="eventType" required defaultValue="">
                    <option value="" disabled>اختر المناسبة</option>
                    <option>عزيمة منزلية</option>
                    <option>حفل زفاف</option>
                    <option>مناسبة شركة</option>
                    <option>حفل تخرج</option>
                    <option>مناسبة أخرى</option>
                  </select>
                </label>
                <label>
                  <span>الإمارة</span>
                  <select name="emirate" required defaultValue="">
                    <option value="" disabled>اختر الإمارة</option>
                    <option>أبوظبي</option>
                    <option>دبي</option>
                    <option>الشارقة</option>
                    <option>عجمان</option>
                    <option>أم القيوين</option>
                    <option>رأس الخيمة</option>
                    <option>الفجيرة</option>
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label className="input-with-icon">
                  <span>تاريخ المناسبة</span>
                  <div><CalendarDays size={20} /><input type="date" name="date" min={today} required /></div>
                </label>
                <label className="input-with-icon">
                  <span>عدد الضيوف المتوقع</span>
                  <div><Users size={20} /><input type="number" name="guests" min="1" max="10000" inputMode="numeric" placeholder="مثال: 50" required /></div>
                </label>
              </div>
              <label>
                <span>ملاحظات <small>اختياري</small></span>
                <textarea name="notes" rows={3} maxLength={300} placeholder="مثال: أصناف مفضلة، حساسية غذائية، أو تفاصيل الموقع" />
              </label>
              <button className="button button-primary form-submit" type="submit">
                <WhatsAppIcon />
                <span>إرسال التفاصيل على واتساب</span>
                <ArrowLeft size={20} />
              </button>
              <p className="form-footnote">بالضغط على الزر ستنتقل إلى واتساب. إرسال الطلب لا يعني تأكيد الحجز.</p>
              <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
            </form>
          </div>
        </section>

        <section className="faq-section shell section-space" id="faq" aria-labelledby="faq-title">
          <div className="faq-heading reveal">
            <p className="section-label">قبل أن ترسل طلبك</p>
            <h2 id="faq-title">إجابات واضحة،<br />بلا مفاجآت.</h2>
            <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">لديك سؤال آخر؟ اسأل على واتساب <ArrowLeft size={19} /></a>
          </div>
          <div className="faq-list reveal">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary><span>{faq.question}</span><ChevronDown size={22} /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta-inner shell reveal">
            <div>
              <p>مناسبتك تبدأ بتفاصيل بسيطة</p>
              <h2>خلّ البوفيه علينا…<br />وابدأ الطلب الآن.</h2>
            </div>
            <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={25} /><span>تواصل على واتساب</span><ArrowLeft /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer shell">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand" href="#top"><BrandMark /><span>{siteConfig.businessName}</span></a><p>خدمة طلبات البوفيه للمناسبات في {siteConfig.serviceArea}.</p></div>
          <div className="footer-contact"><MapPin size={20} /><span>{siteConfig.serviceArea}</span></div>
          <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={20} /> راسلنا على واتساب</a>
        </div>
        <div className="footer-legal" id="privacy">
          <details>
            <summary>سياسة الخصوصية <ChevronDown size={18} /></summary>
            <p>لا تستخدم هذه الصفحة حسابات أو قواعد بيانات ولا تخزن بيانات النموذج على خادم. عند المتابعة إلى واتساب، تخضع استخدامك وبياناتك لسياسة واتساب. لا ترسل بيانات دفع أو وثائق هوية عبر هذه الصفحة.</p>
          </details>
          <details>
            <summary>شروط الطلب <ChevronDown size={18} /></summary>
            <p>الصور توضيحية. الأصناف والأسعار والتوفر وخدمات التجهيز تُتفق في واتساب بحسب الطلب. لا يُعد إرسال النموذج حجزًا مؤكدًا.</p>
          </details>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.businessName}</span><a href="#top">العودة للأعلى ↑</a></div>
      </footer>

      {showMobileCta && (
        <div className="mobile-cta-bar">
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon /><span>اطلب عرض السعر على واتساب</span></a>
        </div>
      )}
    </div>
  )
}
