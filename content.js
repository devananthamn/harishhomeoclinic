// Clinic Website Content Database
// This database holds all page text and image resources for snappy CORS-free hash routing.

window.siteContent = {
  // Home Page
  '/': {
    title: 'Harish Homeo Clinic',
    seoDescription: 'Dr. P. Mukundan is a renowned homeopathic doctor with 40+ years experience in Salem, Tamil Nadu, specializing in skin diseases and kidney stones.',
    contentHTML: `
      <div class="bio-intro-section">
        <div class="bio-text">
          <p class="lead-text"><strong>Dr. P. Mukundan</strong> is a renowned Homoeopath who is practicing for <strong>40+ years</strong> in Salem, Tamilnadu.</p>
          <p>He completed his D.H.M.S from the Government Homoeopathic Medical College in 1983 and did his M.D (Hom) — graduating as a <strong>Gold Medallist</strong> in Materia Medica from Vinayaka Mission University, Salem in 2004.</p>
          <p>He has presented numerous scientific papers at prestigious seminars, including the <em>LIGA Medicorum Homoeopathica Internationalis</em> at New Delhi in 2011. His primary focus of interest and expertise lies in the treatment of chronic <strong>Skin Diseases</strong> and <strong>Renal Calculus (Kidney Stones)</strong>.</p>
          <p>Dr. P. Mukundan is a Former Member of the Tamilnadu Homoeopathy Medical Council (Govt of Tamilnadu) and the Head of Department (HOD) in the Repertory Dept at Dr. Hahnemann Homoeopathy Medical College, Rasipuram, Tamilnadu.</p>
        </div>
        
        <div class="highlight-stats">
          <div class="stat-card">
            <span class="stat-number">40+</span>
            <span class="stat-label">Years of Experience</span>
          </div>
          <div class="stat-card">
            <span class="stat-number"><i class="fa-solid fa-medal"></i></span>
            <span class="stat-label">MD Gold Medalist</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">Thousands</span>
            <span class="stat-label">Recovered Patients</span>
          </div>
        </div>
      </div>

      <div class="content-divider"></div>

      <!-- Why Choose Us Section -->
      <section class="why-choose-us-section">
        <h3 class="section-title-premium"><i class="fa-solid fa-circle-check"></i> Why Choose Us</h3>
        <p class="section-subtitle">Delivering advanced, reliable classical homeopathy backed by decades of clinical success.</p>
        
        <div class="why-choose-grid">
          <div class="why-choose-card">
            <div class="why-icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
            <h4>40+ Years Experience</h4>
            <p>Dr. P. Mukundan has spent over four decades treating complex chronic diseases with safe, individualized remedies.</p>
          </div>
          
          <div class="why-choose-card">
            <div class="why-icon"><i class="fa-solid fa-kit-medical"></i></div>
            <h4>Personalized Treatment</h4>
            <p>Every patient gets constitutional medicine formulated for their unique physical traits and mental stressors.</p>
          </div>
          
          <div class="why-choose-card">
            <div class="why-icon"><i class="fa-solid fa-award"></i></div>
            <h4>Gold Medalist Expertise</h4>
            <p>Graduated as a Gold Medalist in Materia Medica, bringing deep expertise in traditional and modern remedies.</p>
          </div>
          
          <div class="why-choose-card">
            <div class="why-icon"><i class="fa-solid fa-heart-pulse"></i></div>
            <h4>Trusted Patient Care</h4>
            <p>Thousands of patients and families trust our clinic for gentle, side-effect-free, and permanent healing.</p>
          </div>
        </div>
      </section>

      <div class="content-divider"></div>

      <!-- Clinic Slideshow -->
      <section class="clinic-showcase-section">
        <h3 class="section-title-premium"><i class="fa-regular fa-images"></i> Clinic & Academic Showcase</h3>
        <p class="section-subtitle">Take a virtual tour of our diagnostic records, scientific seminars, and clinic certifications.</p>
        
        <div class="premium-carousel" id="clinic-carousel" data-autoplay="true">
          <div class="carousel-track-container">
            <ul class="carousel-track">
              <!-- Carousel slides will be dynamically injected by JS -->
            </ul>
          </div>
          <button class="carousel-btn btn-prev"><i class="fa-solid fa-chevron-left"></i></button>
          <button class="carousel-btn btn-next"><i class="fa-solid fa-chevron-right"></i></button>
          <div class="carousel-nav-dots"></div>
        </div>
      </section>

      <div class="content-divider"></div>

      <!-- Camp Section -->
      <section class="camp-showcase-section">
        <h3 class="section-title-premium"><i class="fa-solid fa-hands-holding-child"></i> COVID-19 Preventive Camp</h3>
        <p class="section-subtitle">Glimpses of free homeopathic preventive medicine distribution camps organized by Harish Homeo Clinic.</p>
        
        <div class="premium-carousel" id="camp-carousel" data-autoplay="false">
          <div class="carousel-track-container">
            <ul class="carousel-track">
              <!-- Carousel slides injected by JS -->
            </ul>
          </div>
          <button class="carousel-btn btn-prev"><i class="fa-solid fa-chevron-left"></i></button>
          <button class="carousel-btn btn-next"><i class="fa-solid fa-chevron-right"></i></button>
          <div class="carousel-nav-dots"></div>
        </div>
      </section>

      <div class="content-divider"></div>

      <!-- Testimonials Section -->
      <section class="testimonials-section">
        <h3 class="section-title-premium"><i class="fa-solid fa-quote-left"></i> Patient Testimonials</h3>
        <p class="section-subtitle">Hear from those who have found relief and healing at Harish Homeo Clinic.</p>
        
        <div class="testimonials-grid">
          <div class="testimonial-card">
            <div class="testimonial-rating">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>
            <p class="testimonial-text">"I was suffering from severe eczema for 3 years. Ointments only gave temporary relief. Within 6 months of Dr. Mukundan's homeopathic treatment, my skin is completely clear. Absolutely amazing!"</p>
            <h5 class="testimonial-name">— R. Rajesh, Salem</h5>
          </div>
          
          <div class="testimonial-card">
            <div class="testimonial-rating">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>
            <p class="testimonial-text">"Avoided kidney stone surgery thanks to Dr. P. Mukundan. The stones crumbled and passed painlessly through urine within 4 weeks of starting his drops. Highly recommend this clinic."</p>
            <h5 class="testimonial-name">— M. Priya, Chennai</h5>
          </div>

          <div class="testimonial-card">
            <div class="testimonial-rating">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>
            <p class="testimonial-text">"Dr. Mukundan's constitutional treatment for my daughter's chronic acne showed results in weeks. Her skin has cleared up completely without any side effects or chemical creams."</p>
            <h5 class="testimonial-name">— K. Suresh, Coimbatore</h5>
          </div>
        </div>
      </section>
    `,
    // Images for home carousels
    clinicImages: [
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/87.jpg?resize=736%2C489&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/93.jpg?resize=736%2C563&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/95.jpg?resize=736%2C552&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/maa0592-2.jpg?resize=736%2C627&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/maa0596-3.jpg?resize=736%2C505&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/dsc_0049.jpg?resize=736%2C491&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/96.jpg?resize=736%2C577&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/97.jpg?resize=666%2C939&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/89.jpg?resize=736%2C465&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/92.jpg?resize=736%2C552&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/90.jpg?resize=736%2C611&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/99.jpg?resize=736%2C981&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/100.jpg?resize=736%2C552&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/102.jpg?resize=736%2C1015&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/104.jpg?resize=736%2C981&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/106.jpg?resize=736%2C1010&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/108.jpg?resize=736%2C823&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/118.jpg?resize=736%2C1041&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/109.jpg?resize=736%2C456&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/112.jpg?resize=736%2C552&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/111.jpg?resize=736%2C981&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/119-1.jpg?resize=736%2C449&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/121.jpg?resize=736%2C481&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/123.jpg?resize=736%2C445&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/122.jpg?resize=529%2C879&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/124.jpg?resize=736%2C449&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/127.jpg?resize=559%2C886&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/126.jpg?resize=736%2C455&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/128.jpg?resize=736%2C505&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/131.jpg?resize=736%2C470&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/134.jpg?resize=736%2C521&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/129.jpg?resize=736%2C489&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/135.jpg?resize=736%2C489&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/140.jpg?resize=736%2C612&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/141.jpg?resize=736%2C544&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/142.jpg?resize=736%2C376&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/143.jpg?resize=736%2C489&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/dsc09919.jpg?resize=736%2C519&ssl=1'
    ],
    campImages: [
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2020/07/46e88c7c-166f-4a34-af66-9e48c7fa133b.jpg?resize=736%2C552&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2020/07/57b57ef0-6fa6-4676-9754-3b0ac78181b4.jpg?resize=736%2C414&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2020/07/6578505c-eb8b-4f5a-9733-80a80a22acdb.jpg?resize=736%2C552&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2020/07/a845a87e-cef4-4374-96df-5b5fd53f722b.jpg?resize=736%2C981&ssl=1',
      'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2020/07/f1817d93-7f22-441d-85e3-62cf08f0371e.jpg?resize=736%2C736&ssl=1'
    ]
  },

  // About Page
  '/about': {
    title: 'About Dr. P. Mukundan',
    seoDescription: 'Learn about Dr. P. Mukundan, M.D. (Hom), his academic achievements, his book Homely Vaidhiyam Homoeopathy, and his 40+ years homeopathic legacy.',
    contentHTML: `
      <div class="about-page-container">
        <p class="about-lead-desc">Dr. P. Mukundan has spent over four decades providing gentle, precise, and highly curative homeopathic healing to patients across India.</p>
        
        <div class="bio-grid">
          <div class="bio-points">
            <h4><i class="fa-solid fa-graduation-cap"></i> Education & Achievements</h4>
            <ul>
              <li><strong>D.H.M.S:</strong> Obtained from the prestigious Government Homoeopathic Medical College, Chennai in 1983.</li>
              <li><strong>M.D (Hom):</strong> Gold Medalist in Materia Medica from Vinayaka Mission University, Salem in 2004.</li>
              <li><strong>Government Legacy:</strong> Former Member of the Tamilnadu Homoeopathy Medical Council, appointed by the Government of Tamil Nadu.</li>
              <li><strong>Academic Role:</strong> HOD of Repertory at Dr. Hahnemann Homoeopathy Medical College, Rasipuram.</li>
            </ul>
          </div>
        </div>

        <div class="content-divider"></div>

        <section class="book-auth-section">
          <h3 class="section-title-premium"><i class="fa-solid fa-book-open-reader"></i> Book Authored</h3>
          <p class="section-subtitle">Dr. P. Mukundan has authored a popular handbook detailing safe, everyday homeopathic remedies for Tamil-speaking communities.</p>
          
          <div class="book-flex-card">
            <div class="book-info">
              <span class="book-badge">Publications</span>
              <h4>ஹோம்லி வைத்தியம் ஹோமியோபதி</h4>
              <p class="book-desc-text">A simple, comprehensive guide to home remedies, family healthcare, and first-aid remedies based on classical homeopathic principles. Written in accessible Tamil, it serves as a medical handbook in thousands of households.</p>
              <div class="book-meta">
                <span><strong>Author:</strong> Dr. P. Mukundan, M.D (Hom)</span>
                <span><strong>Focus:</strong> Primary Care & First Aid Homeopathy</span>
              </div>
            </div>
            
            <div class="book-cover-container">
              <img src="https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/04/book.jpg?resize=736%2C552&ssl=1" alt="Homely Vaidhiyam Homoeopathy Book Cover" class="book-cover-image">
            </div>
          </div>
        </section>
      </div>
    `
  },

  // Gallery Page
  '/gallery': {
    title: 'Clinic Gallery',
    seoDescription: 'Explore pictures of Harish Homeo Clinic facilities, certificates, gold medals, and medical seminars.',
    contentHTML: `
      <div class="gallery-page-container">
        <p class="gallery-lead">A compilation of our credentials, clinical setups, awards, and historical medical seminars.</p>
        
        <div class="gallery-grid" id="clinic-gallery-grid">
          <!-- Gallery photos will be generated dynamically by JS -->
        </div>
      </div>
    `
  },

  // Contact / Appointment Page
  '/contact': {
    title: 'Book an Appointment',
    seoDescription: 'Contact Harish Homeo Clinic in Salem or book an online consultation for Chennai and Attur patients.',
    contentHTML: `
      <div class="contact-page-container">
        
        <div class="clinic-addresses-grid">
          <!-- Salem Address Card -->
          <div class="address-card">
            <div class="card-badge"><i class="fa-solid fa-hospital"></i> In-Person Clinic</div>
            <h4>Salem Clinic (Headquarters)</h4>
            <p class="address-details">
              <strong>Harish Homoeo Clinic</strong><br>
              15. Kamaraj Colony, Peramanur Main Road,<br>
              Four Roads, Salem — 636007.
            </p>
            <div class="card-actions">
              <a href="tel:04272314446" class="address-action-btn"><i class="fa-solid fa-phone"></i> 0427-2314446</a>
              <a href="tel:+919842733003" class="address-action-btn primary"><i class="fa-solid fa-mobile-screen"></i> Call Mobile</a>
            </div>
          </div>

          <!-- Chennai Address Card -->
          <div class="address-card courier-card">
            <div class="card-badge courier"><i class="fa-solid fa-truck-fast"></i> Courier Delivery</div>
            <h4>Chennai Clinic (Online)</h4>
            <p class="address-details">
              <strong>Online Consultation & Diagnosis</strong><br>
              Get customized treatment plans via phone or video consultation. Medicines are shipped promptly via courier.
            </p>
            <div class="card-actions">
              <a href="tel:+919842733003" class="address-action-btn primary"><i class="fa-solid fa-phone-volume"></i> Consult Online</a>
            </div>
          </div>

          <!-- Attur Address Card -->
          <div class="address-card courier-card">
            <div class="card-badge courier"><i class="fa-solid fa-truck-fast"></i> Courier Delivery</div>
            <h4>Attur Clinic (Online)</h4>
            <p class="address-details">
              <strong>Online Consultation & Diagnosis</strong><br>
              Consult Dr. P. Mukundan remotely. Custom homeopathic drops and pills shipped securely directly to your address.
            </p>
            <div class="card-actions">
              <a href="tel:+919842733003" class="address-action-btn primary"><i class="fa-solid fa-phone-volume"></i> Consult Online</a>
            </div>
          </div>
        </div>

        <div class="content-divider"></div>

        <div class="form-and-map-grid">
          <!-- Appointment Booking Form -->
          <div class="contact-form-container">
            <h4><i class="fa-regular fa-envelope"></i> Send an Inquiry</h4>
            <p class="form-sub">Please fill in your details and describe your symptoms. Our clinic will reach out to schedule your slot.</p>
            
            <form id="clinic-appointment-form" class="modern-contact-form">
              <div class="form-group">
                <label for="form-name">Name <span class="required">*</span></label>
                <input type="text" id="form-name" required placeholder="Your full name">
              </div>
              <div class="form-group">
                <label for="form-phone">Phone Number <span class="required">*</span></label>
                <input type="tel" id="form-phone" required placeholder="10-digit mobile number">
              </div>
              <div class="form-group">
                <label for="form-email">Email Address</label>
                <input type="email" id="form-email" placeholder="name@example.com">
              </div>
              <div class="form-group">
                <label for="form-comments">Describe Symptoms / Illness <span class="required">*</span></label>
                <textarea id="form-comments" required rows="5" placeholder="E.g., Chronic acne for 2 years, kidney stone diagnosis details..."></textarea>
              </div>
              <button type="submit" class="submit-form-btn">Submit Appointment Request</button>
            </form>
            <div id="form-success-alert" class="form-success-box hidden">
              <i class="fa-solid fa-circle-check"></i>
              <div>
                <h5>Thank you for your response!</h5>
                <p>Dr. P. Mukundan's clinic will call you shortly on the provided number to confirm your consultation time.</p>
              </div>
            </div>
          </div>

          <!-- Clinic Location map & photo -->
          <div class="location-showcase">
            <div class="map-embed-wrapper">
              <iframe src="https://www.google.com/maps/embed?pb=%211m18%211m12%211m3%211d3907.429308595345%212d78.1456775153374%213d11.663956845371912%212m3%211f0%212f0%213f0%213m2%211i1024%212i768%214f13.1%213m3%211m2%211s0x3babf1206e4fa25f%3A0x647f44067ef6dc17%212sHarish%20Homoeo%20Clinic%215e0%213m2%211sen%212sin%214v1555666348222%215m2%211sen%212sin" width="100%" height="320" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
            
            <div class="clinic-photo-card">
              <img src="https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/04/clinic-1.jpg?resize=736%2C314&ssl=1" alt="Harish Homeo Clinic Exterior" class="clinic-facade-img">
              <p class="caption-text"><i class="fa-solid fa-location-dot"></i> Clinic entrance at Kamaraj Colony, Salem.</p>
            </div>
          </div>
        </div>

      </div>
    `
  },

  // Diseases landing index
  '/case-study': {
    title: 'Treated Diseases',
    seoDescription: 'Browse the medical conditions treated effectively with constitutional homeopathy, including skin disorders, renal calculus, and female disorders.',
    contentHTML: `
      <div class="diseases-index-container">
        <p class="diseases-lead">We specialize in providing root-cause healing for chronic ailments using tailored, individual homeopathic remedies.</p>
        
        <div class="diseases-main-sections">
          <!-- Skin Diseases Card -->
          <div class="category-panel">
            <div class="category-header">
              <i class="fa-solid fa-hand-holding-medical category-icon"></i>
              <div>
                <h4>Chronic Skin Disorders</h4>
                <p>Treatment that goes beneath the surface to address systemic imbalances causing dermatological issues.</p>
              </div>
            </div>
            <div class="disease-cards-container">
              <a href="#/acne" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-face-frown"></i></div>
                <div class="disease-card-text">
                  <h5>Acne (Pimples)</h5>
                  <p>Root-cause healing to regulate sebum and clear skin without scars.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/alopecia" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-spa"></i></div>
                <div class="disease-card-text">
                  <h5>Alopecia (Hair Loss)</h5>
                  <p>Stimulates hair follicles to halt shedding and promote natural regrowth.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/cellulitis" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-shield-virus"></i></div>
                <div class="disease-card-text">
                  <h5>Cellulitis</h5>
                  <p>Relieves painful skin inflammation and prevents deep tissue recurrence.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/corns" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-shoe-prints"></i></div>
                <div class="disease-card-text">
                  <h5>Corns & Calluses</h5>
                  <p>Softens hyperkeratosis to painlessly eliminate corns from the root.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/eczema" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-hand-dots"></i></div>
                <div class="disease-card-text">
                  <h5>Eczema</h5>
                  <p>Calms hyper-active immune responses to heal dry, itchy skin cracks.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/keratosis-pilaris" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-feather-pointed"></i></div>
                <div class="disease-card-text">
                  <h5>Keratosis Pilaris</h5>
                  <p>Normalizes keratin production to smooth out dry, rough skin bumps.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/leucoderma" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-droplet-slash"></i></div>
                <div class="disease-card-text">
                  <h5>Leucoderma (Vitiligo)</h5>
                  <p>Addresses autoimmune pigment loss to gradually restore skin color.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/molluscum-contagiosum" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-virus-covid"></i></div>
                <div class="disease-card-text">
                  <h5>Molluscum</h5>
                  <p>Antiviral immune support to clear contagions painlessly without scarring.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/psoriasis" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-layer-group"></i></div>
                <div class="disease-card-text">
                  <h5>Psoriasis</h5>
                  <p>Normalizes rapid cell division and relieves intense burning and scaling.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/warts" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
                <div class="disease-card-text">
                  <h5>Warts</h5>
                  <p>Antiviral homeopathic remedies to shrink and shed warts from the root.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
            </div>
          </div>

          <!-- Other Specializations -->
          <div class="other-specializations-grid">
            <div class="specialization-card">
              <i class="fa-solid fa-person-rays card-icon"></i>
              <h4>Kidney Stones (Renal Calculus)</h4>
              <p>Homeopathic remedies to naturally dissolve and aid the painless passage of renal stones, avoiding surgical interventions.</p>
              <a href="#/kidney-stones" class="read-more-link">Read Treatment Protocol <i class="fa-solid fa-arrow-right"></i></a>
            </div>

            <div class="specialization-card">
              <i class="fa-solid fa-person-dress card-icon"></i>
              <h4>Female Disorders</h4>
              <p>Gentle and hormonal-free homeopathic care for menstrual irregularities, PCOS, thyroid issues, and overall systemic health.</p>
              <a href="#/female-disorders" class="read-more-link">Read Treatment Protocol <i class="fa-solid fa-arrow-right"></i></a>
            </div>
          </div>
        </div>

      </div>
    `
  },

  // Skin Diseases landing index
  '/skin': {
    title: 'Skin Diseases',
    seoDescription: 'Homeopathic treatment for chronic skin diseases like eczema, psoriasis, alopecia, warts, and molluscum.',
    contentHTML: `
      <div class="diseases-index-container">
        <p class="diseases-lead">Constitutional homeopathic treatment is highly effective for chronic skin conditions, working from inside out.</p>
        
        <div class="category-panel">
          <div class="category-header">
            <i class="fa-solid fa-hand-holding-medical category-icon"></i>
            <div>
              <h4>Skin Diseases Index</h4>
              <p>Select a condition below to read about its types, symptoms, causes, and homeopathic healing approach.</p>
            </div>
          </div>
            <div class="disease-cards-container">
              <a href="#/acne" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-face-frown"></i></div>
                <div class="disease-card-text">
                  <h5>Acne (Pimples)</h5>
                  <p>Root-cause healing to regulate sebum and clear skin without scars.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/alopecia" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-spa"></i></div>
                <div class="disease-card-text">
                  <h5>Alopecia (Hair Loss)</h5>
                  <p>Stimulates hair follicles to halt shedding and promote natural regrowth.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/cellulitis" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-shield-virus"></i></div>
                <div class="disease-card-text">
                  <h5>Cellulitis</h5>
                  <p>Relieves painful skin inflammation and prevents deep tissue recurrence.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/corns" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-shoe-prints"></i></div>
                <div class="disease-card-text">
                  <h5>Corns & Calluses</h5>
                  <p>Softens hyperkeratosis to painlessly eliminate corns from the root.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/eczema" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-hand-dots"></i></div>
                <div class="disease-card-text">
                  <h5>Eczema</h5>
                  <p>Calms hyper-active immune responses to heal dry, itchy skin cracks.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/keratosis-pilaris" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-feather-pointed"></i></div>
                <div class="disease-card-text">
                  <h5>Keratosis Pilaris</h5>
                  <p>Normalizes keratin production to smooth out dry, rough skin bumps.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/leucoderma" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-droplet-slash"></i></div>
                <div class="disease-card-text">
                  <h5>Leucoderma (Vitiligo)</h5>
                  <p>Addresses autoimmune pigment loss to gradually restore skin color.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/molluscum-contagiosum" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-virus-covid"></i></div>
                <div class="disease-card-text">
                  <h5>Molluscum</h5>
                  <p>Antiviral immune support to clear contagions painlessly without scarring.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/psoriasis" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-layer-group"></i></div>
                <div class="disease-card-text">
                  <h5>Psoriasis</h5>
                  <p>Normalizes rapid cell division and relieves intense burning and scaling.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
              <a href="#/warts" class="disease-visual-card">
                <div class="disease-card-icon"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
                <div class="disease-card-text">
                  <h5>Warts</h5>
                  <p>Antiviral homeopathic remedies to shrink and shed warts from the root.</p>
                </div>
                <div class="disease-card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
              </a>
            </div>
        </div>
      </div>
    `
  },

  // Specific Disease Pages
  '/acne': {
    title: 'Acne Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Acne is a skin condition that occurs when your hair follicles become plugged with sebum (excess oil) and dead skin cells. It appears on the face, forehead, chest, upper back, and shoulders. While common during teenage years, it can affect people of all ages.',
    types: ['Whiteheads & Blackheads', 'Inflammatory Papules', 'Pimples (Pustules)', 'Deep, painful Nodules', 'Cystic Lesions'],
    causes: ['Excess sebum (oil) production', 'Clogged hair follicles due to oil and dead cells', 'Propionibacterium acnes bacterial accumulation', 'Hormonal fluctuations (specifically androgens)'],
    treatment: 'Homoeopathic approach is highly individualised. Remedies are selected by assessing the patient\'s overall constitution, stress triggers, and skin texture. Homeopathic internal medicines reduce excessive sebum gland secretion naturally, clearing the skin without leaving scars or requiring harsh topical chemical application.'
  },

  '/alopecia': {
    title: 'Alopecia (Hair Loss) Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg', // Fallback skin banner
    description: 'Alopecia refers to hair loss from the scalp or body. It can manifest as small, patchy circular bald spots (Alopecia Areata), complete scalp baldness (Alopecia Totalis), or progressive thinning (Androgenetic Alopecia).',
    types: ['Alopecia Areata (Patchy hair loss)', 'Alopecia Totalis (Full scalp loss)', 'Traction Alopecia (Due to pulling)', 'Telogen Effluvium (Stress-induced thinning)'],
    causes: ['Autoimmune malfunction where body attacks hair follicles', 'Genetics & hereditary factors', 'Severe emotional stress or physical illness', 'Nutritional deficiencies and thyroid imbalances'],
    treatment: 'Homeopathy stimulates the body\'s immune system to stop attacking hair roots. Constitutional remedies stimulate the hair follicles, promote healthy regrowth, regulate hormonal imbalances, and treat underlying anxiety or stress that triggers hair shedding.'
  },

  '/cellulitis': {
    title: 'Cellulitis Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Cellulitis is a deep bacterial skin infection that causes redness, swelling, warmth, and tenderness in the affected area. It typically occurs on the lower legs, though it can occur anywhere.',
    types: ['Localized Skin Infection', 'Purulent Cellulitis (with pus drainage)', 'Orbital or facial cellulitis (requiring immediate care)'],
    causes: ['Bacterial entry (Streptococcus or Staphylococcus) through cuts, cracks, or insect bites', 'Poor lymphatic circulation', 'Chronic conditions like eczema or athlete\'s foot that break skin integrity'],
    treatment: 'Homeopathic remedies are extremely effective in managing recurrent cellulitis. Remedies reduce pain, inflammation, and heat in the tissues, limit the spread of the infection, and boost systemic immunity to prevent frequent recurrence.'
  },

  '/corns': {
    title: 'Corns & Calluses Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Corns are localized, thick, painful areas of skin that develop due to repetitive pressure or friction. They usually form on the tops and sides of toes or on the soles of feet.',
    types: ['Hard Corns (concentrated keratin spots)', 'Soft Corns (whitish, moist areas between toes)', 'Seed Corns (small, highly tender pressure points)'],
    causes: ['Ill-fitting, tight, or high-heeled footwear', 'Walking barefoot or running frequently', 'Mechanical friction from structural foot deformities'],
    treatment: 'Instead of surgical excision or acidic corn caps, which often result in recurrence, homeopathy treats corns constitutionally. Internal medicines soften the hyperkeratosis, relieve localized throbbing pain, and eliminate the core of the corn naturally from the inside.'
  },

  '/eczema': {
    title: 'Eczema Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/04/ecz1-1.jpg',
    description: 'Eczema is a chronic inflammatory skin condition characterized by dry, red, extremely itchy rashes. It is the body\'s internal way of indicating that the immune system is hyper-reactive.',
    types: ['Atopic Dermatitis', 'Contact Dermatitis (allergen-induced)', 'Seborrheic Dermatitis (dandruff/scalp eczema)', 'Dyshidrotic Eczema (blisters on fingers and palms)'],
    causes: ['Genetic predisposition to skin barrier weakness', 'Overactive immune response to allergens, dust, or soaps', 'Stress, weather fluctuations, and dry environments'],
    treatment: 'Homeopathy treats eczema by addressing the underlying constitutional allergy. Rather than suppressing the rash with steroid ointments (which can cause internal complications), homeopathic drops and tablets calm immune overreactivity, heal dry skin cracks, and eliminate itching permanently.'
  },

  '/keratosis-pilaris': {
    title: 'Keratosis Pilaris Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Keratosis Pilaris is a harmless but cosmetically distressing skin condition that causes rough, tiny, red or white bumps, typically on the upper arms, thighs, cheeks, or buttocks, often referred to as "chicken skin".',
    types: ['Keratosis Pilaris Alba (rough white bumps)', 'Keratosis Pilaris Rubra (red, inflamed bumps)'],
    causes: ['Buildup of keratin (a protective hair protein) in the skin pores', 'Genetic links', 'Dry skin conditions, worsening in winter months'],
    treatment: 'Homeopathic constitutional remedies regulate the body\'s keratin production. Gentle internal medicines improve skin texture, reduce inflammation around the follicles, and resolve the bumps naturally without requiring aggressive abrasive scrubs.'
  },

  '/leucoderma': {
    title: 'Leucoderma (Vitiligo) Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Leucoderma (Vitiligo) is a pigmentary disorder characterized by the progressive loss of melanocytes, resulting in white patches on various parts of the skin and mucous membranes.',
    types: ['Segmental Vitiligo (restricted to one side)', 'Non-Segmental Vitiligo (bilateral and symmetrical patches)', 'Focal Vitiligo (limited to few patches)'],
    causes: ['Autoimmune destruction of pigment-producing melanocytes', 'Severe emotional distress or trauma', 'Genetic vulnerability'],
    treatment: 'Homeopathy targets the autoimmune root cause. It aims to arrest the active spread of white patches and gradually stimulate melanocyte pigment synthesis to re-pigment the white spots naturally.'
  },

  '/molluscum-contagiosum': {
    title: 'Molluscum Contagiosum Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Molluscum Contagiosum is a viral skin infection that causes small, firm, dome-shaped bumps with a characteristic central dimple. It is highly contagious, especially among children.',
    types: ['Localized Viral Lesions', 'Generalized Pediatric Molluscum'],
    causes: ['Infection by the Molluscum Contagiosum Virus (MCV)', 'Direct skin-to-skin contact or contact with contaminated toys/towels'],
    treatment: 'Avoid painful cosmetic procedures like freezing (cryotherapy) or scraping. Homeopathic remedies trigger the body\'s natural antiviral immune response, causing the lesions to dry up, crust over, and drop off cleanly without leaving any scarring.'
  },

  '/psoriasis': {
    title: 'Psoriasis Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Psoriasis is a chronic autoimmune condition that accelerates the life cycle of skin cells, leading to a rapid buildup of rough, red plaques covered with silvery scales. It is often accompanied by severe itching and pain.',
    types: ['Plaque Psoriasis (thick scaly patches)', 'Guttate Psoriasis (small drop-like spots)', 'Inverse Psoriasis (in skin folds)', 'Psoriatic Arthritis (joint pain with skin rash)'],
    causes: ['Overactive T-cells triggering rapid cell division', 'Genetic factors', 'Triggers such as stress, skin injuries, cold weather, and infections'],
    treatment: 'Constitutional homeopathic remedies normalize the hyperactive skin cell proliferation cycle. Treatment focuses on reducing scaling, soothing the intense burning itch, and calming the emotional stressors that trigger psoriatic flare-ups.'
  },

  '/warts': {
    title: 'Warts Treatment',
    image: 'https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg',
    description: 'Warts are small, rough, non-cancerous growths on the skin caused by viral infections. They can appear on hands, fingers, soles of feet (plantar warts), or face.',
    types: ['Common Warts (rough growths on hands)', 'Plantar Warts (painful inward warts on soles)', 'Flat Warts (smooth, tiny warts on face/arms)', 'Filiform Warts (thread-like growths)'],
    causes: ['Infection of the top skin layer by the Human Papillomavirus (HPV)', 'Transmission through small skin cuts or direct touch'],
    treatment: 'Homeopathy offers a painless, non-surgical solution to warts. Internal remedies target the HPV virus, causing the warts to turn black, shrink, and fall off naturally from the root, ensuring zero scarring or recurrence.'
  },

  '/kidney-stones': {
    title: 'Kidney Stones (Renal Calculus)',
    image: 'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/05/35.jpg?resize=736%2C552&ssl=1',
    description: 'Kidney stones are hard deposits made of minerals and acid salts that crystallize inside the kidneys. They can cause excruciating pain in the back, side, and lower abdomen when moving down the urinary tract.',
    types: ['Calcium Oxalate Stones (most common)', 'Uric Acid Stones', 'Struvite Stones (infection-related)', 'Cystine Stones'],
    causes: ['Inadequate water intake / dehydration', 'Excess calcium, oxalate, or uric acid in urine', 'Dietary habits and metabolic disorders', 'Genetic history of stone formation'],
    treatment: 'Homeopathy is highly successful in treating kidney stones. Specific homeopathic remedies act on the stone to gradually disintegrate and pulverize it into sand-like particles. It also relaxes the smooth muscles of the ureter to facilitate painless flushing of the fragments through urine, while correcting the underlying metabolic tendency to prevent new stones from forming.'
  },

  '/female-disorders': {
    title: 'Female Disorders',
    image: 'https://i0.wp.com/homoeoremedy.com/wp-content/uploads/2019/04/header-5-1.jpg?fit=1200%2C487&ssl=1',
    description: 'Female wellness involves a delicate balance of endocrine hormones. Homeopathy offers a natural, hormone-free path to treating menstrual, reproductive, and metabolic issues in women of all age groups.',
    types: ['PCOS / PCOD (Polycystic Ovarian Syndrome)', 'Irregular or Painful Menses (Dysmenorrhea)', 'Fibroids and Ovarian Cysts', 'Menopausal Syndrome & hot flashes', 'Thyroid dysfunctions (Hypothyroidism)'],
    causes: ['Endocrine disruptions and hormonal imbalances', 'High stress, lack of sleep, and sedentary lifestyles', 'Genetic factors and metabolic changes'],
    treatment: 'Instead of external hormone replacement therapy (HRT) or oral contraceptive pills, which suppress symptoms and can cause side effects, homeopathy works by restoring the body\'s natural endocrine balance. Constitutional remedies regulate the menstrual cycle, dissolve ovarian cysts, manage weight issues, and treat mood fluctuations naturally.'
  }
};
