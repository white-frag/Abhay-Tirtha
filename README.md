# Abhay Tirtha - ISKCON Kolkata Temple Fundraising Website

A comprehensive devotional platform for global fundraising and donor engagement for the Abhay Tirtha temple project in Kolkata.

## Features

### Core Functionality
- **Multi-language Support** - English, Hindi, and Bengali
- **Donation Programs** - Pioneer Member, Divine Member, and Srila Prabhupada Sevak programs with tier-based contributions
- **Real-time Progress Tracking** - Live fundraising progress bar and milestone tracking
- **Donor Recognition** - Roll of Honour showcasing generous contributors
- **Construction Updates** - Timeline-based progress updates with media galleries
- **Contact Management** - Integrated contact form with database storage
- **Media Gallery** - Organized photo and video galleries with category filtering

### Pages
1. **Home** - Hero banner, contribution tiles, progress bar, video section, project overview
2. **About** - Vision, mission, project significance, timeline, and Srila Prabhupada's connection
3. **Seva Programs** - Detailed program tiers with benefits and pricing
4. **Donate** - Comprehensive donation form with payment integration guidance
5. **Progress** - Construction updates and Roll of Honour
6. **Gallery** - Media library with category filters
7. **Contact** - Contact form and information

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18 or higher
- Supabase account

### Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Database Schema

The application uses Supabase with the following tables:
- `donation_programs` - Seva programs (Pioneer, Divine, Sevak)
- `donation_tiers` - Contribution tiers within each program
- `donors` - Donor information
- `donations` - Donation transactions
- `construction_updates` - Progress updates with media
- `media_gallery` - Photo and video library
- `events` - Upcoming and past events
- `testimonials` - Messages from leaders
- `blog_posts` - Spiritual content
- `contact_submissions` - Contact form entries
- `site_settings` - Global configuration

All tables have Row Level Security (RLS) enabled with appropriate policies.

## Payment Integration

The donation form is ready for payment gateway integration. To enable payments:

1. **For Indian Users**: Integrate Razorpay
   - Sign up at razorpay.com
   - Add Razorpay SDK to the project
   - Update the donation form submission handler

2. **For International Users**: Integrate Stripe
   - Sign up at stripe.com
   - Add Stripe SDK to the project
   - Configure multi-currency support

3. Implement receipt generation and 80G certificate issuance

## Design Philosophy

- **Devotional Aesthetic** - Warm orange/saffron tones representing spiritual energy
- **User-Friendly** - Intuitive navigation and clear call-to-actions
- **Transparent** - Real-time progress tracking and donor recognition
- **Responsive** - Mobile-first design for global accessibility
- **Accessible** - Multi-language support (English, Hindi, Bengali)

## Future Enhancements

- Virtual Reality temple walkthrough
- Mobile app for donations and updates
- Donor dashboard with contribution history
- Automated email notifications
- Advanced analytics and reporting
- Payment gateway integration
- Admin panel for content management

## Contributing

This is a sacred project for ISKCON Kolkata. Please maintain the devotional spirit in all contributions.

## License

All rights reserved - ISKCON Kolkata

## Contact

For questions or support:
- Email: seva@abhaytirtha.org
- Phone: +91-XXXXXXXXXX

---

**Hare Krishna! Hare Krishna! Krishna Krishna! Hare Hare!**
**Hare Rama! Hare Rama! Rama Rama! Hare Hare!**
