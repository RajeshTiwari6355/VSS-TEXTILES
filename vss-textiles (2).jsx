import { useState, useEffect, useCallback, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, name: "Designer Kurti", price: 899, category: "Kurtis", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80", description: "Elegant hand-embroidered designer kurti with intricate floral motifs. Crafted from premium cotton-silk blend. Perfect for festive occasions and casual outings.", sizes: ["S","M","L","XL"], rating: 4.8, reviews: 124, badge: "Bestseller" },
  { id: 2, name: "Cotton Printed Top", price: 549, category: "Tops", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&q=80", description: "Breezy cotton printed top with vibrant block-print patterns. Lightweight and comfortable for all-day wear. Machine washable.", sizes: ["S","M","L","XL"], rating: 4.5, reviews: 89, badge: "New" },
  { id: 3, name: "Party Wear Suit", price: 2199, category: "Suits", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80", description: "Stunning party wear suit with heavy embroidery and sequin work. Includes matching dupatta and bottom. Ideal for weddings and celebrations.", sizes: ["S","M","L","XL"], rating: 4.9, reviews: 67, badge: "Premium" },
  { id: 4, name: "Silk Saree", price: 3499, category: "Sarees", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80", description: "Pure Banarasi silk saree with zari border and rich pallu. Traditional handloom weave with contemporary patterns. Comes with unstitched blouse piece.", sizes: ["Free Size"], rating: 5.0, reviews: 42, badge: "Exclusive" },
  { id: 5, name: "Casual Kurti Set", price: 1199, category: "Kurtis", image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4a7c?w=600&q=80", description: "Comfortable 3-piece casual kurti set with palazzo and dupatta. Soft rayon fabric with digital print. Great for everyday fashion.", sizes: ["S","M","L","XL"], rating: 4.6, reviews: 156, badge: "Popular" },
  { id: 6, name: "Embroidered Suit", price: 1799, category: "Suits", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80", description: "Beautifully embroidered salwar suit with thread-work detailing. Semi-formal style perfect for office and family events. Includes matching accessories.", sizes: ["S","M","L","XL"], rating: 4.7, reviews: 98, badge: "" },
  { id: 7, name: "Floral Anarkali", price: 2499, category: "Kurtis", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80", description: "Floor-length floral Anarkali with graceful silhouette. Heavy flair with elegant print. Pairs beautifully with churidar or leggings.", sizes: ["S","M","L","XL"], rating: 4.4, reviews: 73, badge: "New" },
  { id: 8, name: "Chanderi Saree", price: 2799, category: "Sarees", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80", description: "Lightweight Chanderi silk saree with subtle gold border. Elegant drape ideal for daytime events and festivals.", sizes: ["Free Size"], rating: 4.7, reviews: 35, badge: "" },
];

const CATEGORIES = ["All", "Kurtis", "Tops", "Suits", "Sarees"];

// ─── STYLES ─────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --rose: #C8445A;
    --rose-light: #F5E6EA;
    --rose-deep: #8C2035;
    --gold: #B8976A;
    --gold-light: #F7F0E8;
    --cream: #FDF8F5;
    --charcoal: #1A1A2E;
    --gray: #6B6B7A;
    --gray-light: #F0EEF3;
    --white: #FFFFFF;
    --border: rgba(200,68,90,0.15);
    --shadow: 0 4px 24px rgba(26,26,46,0.08);
    --ff-display: 'Playfair Display', Georgia, serif;
    --ff-body: 'Jost', sans-serif;
    --nav-h: 70px;
    --radius: 12px;
  }

  body { font-family: var(--ff-body); background: var(--cream); color: var(--charcoal); line-height: 1.6; }

  /* NAV */
  .nav { position: sticky; top: 0; z-index: 100; background: var(--white); border-bottom: 1px solid var(--border); height: var(--nav-h); display: flex; align-items: center; }
  .nav-inner { max-width: 1280px; margin: 0 auto; padding: 0 24px; width: 100%; display: flex; align-items: center; gap: 32px; }
  .logo { font-family: var(--ff-display); font-size: 22px; color: var(--rose); cursor: pointer; flex-shrink: 0; letter-spacing: 0.5px; }
  .logo span { color: var(--gold); }
  .nav-links { display: flex; gap: 24px; flex: 1; }
  .nav-link { font-size: 14px; font-weight: 500; color: var(--gray); cursor: pointer; padding: 4px 0; border-bottom: 2px solid transparent; transition: all 0.2s; letter-spacing: 0.5px; }
  .nav-link:hover, .nav-link.active { color: var(--rose); border-bottom-color: var(--rose); }
  .nav-search { flex: 1; max-width: 320px; position: relative; }
  .nav-search input { width: 100%; padding: 8px 36px 8px 14px; border: 1px solid var(--border); border-radius: 24px; font-family: var(--ff-body); font-size: 13px; background: var(--gray-light); outline: none; transition: border 0.2s; }
  .nav-search input:focus { border-color: var(--rose); background: var(--white); }
  .nav-search-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: var(--gray); font-size: 14px; }
  .nav-actions { display: flex; align-items: center; gap: 16px; }
  .nav-btn { background: none; border: none; cursor: pointer; font-family: var(--ff-body); font-size: 13px; font-weight: 500; color: var(--gray); padding: 6px 12px; border-radius: 6px; transition: all 0.2s; display: flex; align-items: center; gap: 6px; }
  .nav-btn:hover { background: var(--rose-light); color: var(--rose); }
  .cart-btn { background: var(--rose); color: var(--white) !important; border-radius: 20px; padding: 6px 16px !important; }
  .cart-btn:hover { background: var(--rose-deep) !important; }
  .cart-badge { background: var(--gold); color: var(--white); border-radius: 10px; padding: 1px 7px; font-size: 11px; font-weight: 600; }

  /* HERO */
  .hero { min-height: 580px; background: linear-gradient(135deg, #1A1A2E 0%, #2D1B30 50%, #3D1A28 100%); display: flex; align-items: center; position: relative; overflow: hidden; }
  .hero-bg-pattern { position: absolute; inset: 0; background-image: radial-gradient(circle at 20% 50%, rgba(200,68,90,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(184,151,106,0.12) 0%, transparent 40%); }
  .hero-inner { max-width: 1280px; margin: 0 auto; padding: 80px 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; position: relative; z-index: 1; width: 100%; }
  .hero-tag { display: inline-flex; align-items: center; gap: 8px; background: rgba(200,68,90,0.2); border: 1px solid rgba(200,68,90,0.4); border-radius: 20px; padding: 4px 14px; font-size: 12px; color: #F5B8C4; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 20px; }
  .hero-title { font-family: var(--ff-display); font-size: clamp(36px, 5vw, 58px); color: var(--white); line-height: 1.15; margin-bottom: 20px; }
  .hero-title em { color: var(--gold); font-style: italic; }
  .hero-sub { font-size: 16px; color: rgba(255,255,255,0.65); line-height: 1.7; margin-bottom: 36px; font-weight: 300; }
  .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }
  .btn-primary { background: var(--rose); color: var(--white); border: none; padding: 14px 32px; border-radius: 4px; font-family: var(--ff-body); font-size: 14px; font-weight: 600; cursor: pointer; letter-spacing: 1px; text-transform: uppercase; transition: all 0.2s; }
  .btn-primary:hover { background: var(--rose-deep); transform: translateY(-1px); }
  .btn-outline { background: transparent; color: var(--white); border: 1px solid rgba(255,255,255,0.4); padding: 14px 32px; border-radius: 4px; font-family: var(--ff-body); font-size: 14px; font-weight: 500; cursor: pointer; letter-spacing: 1px; text-transform: uppercase; transition: all 0.2s; }
  .btn-outline:hover { border-color: var(--gold); color: var(--gold); }
  .hero-stats { display: flex; gap: 40px; margin-top: 40px; }
  .hero-stat-num { font-family: var(--ff-display); font-size: 28px; color: var(--gold); font-weight: 600; }
  .hero-stat-label { font-size: 12px; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 1px; }
  .hero-img-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .hero-img-card { border-radius: 16px; overflow: hidden; position: relative; }
  .hero-img-card img { width: 100%; height: 200px; object-fit: cover; display: block; transition: transform 0.4s; }
  .hero-img-card:hover img { transform: scale(1.05); }
  .hero-img-card:first-child { grid-row: span 2; }
  .hero-img-card:first-child img { height: 416px; }
  .hero-img-overlay { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0,0,0,0.5)); padding: 16px; }
  .hero-img-label { font-size: 13px; color: var(--white); font-weight: 500; }

  /* SECTION HEADERS */
  .section { max-width: 1280px; margin: 0 auto; padding: 60px 24px; }
  .section-header { text-align: center; margin-bottom: 48px; }
  .section-eyebrow { font-size: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: var(--rose); margin-bottom: 10px; }
  .section-title { font-family: var(--ff-display); font-size: clamp(28px, 4vw, 42px); color: var(--charcoal); }
  .section-sub { font-size: 15px; color: var(--gray); margin-top: 10px; }

  /* CATEGORIES */
  .cats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .cat-card { border-radius: var(--radius); overflow: hidden; cursor: pointer; position: relative; aspect-ratio: 3/4; box-shadow: var(--shadow); }
  .cat-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
  .cat-card:hover img { transform: scale(1.08); }
  .cat-overlay { position: absolute; inset: 0; background: linear-gradient(transparent 40%, rgba(26,26,46,0.75) 100%); display: flex; flex-direction: column; justify-content: flex-end; padding: 20px; }
  .cat-name { font-family: var(--ff-display); font-size: 22px; color: var(--white); font-weight: 600; }
  .cat-count { font-size: 12px; color: rgba(255,255,255,0.7); margin-top: 4px; }
  .cat-arrow { margin-top: 12px; width: 36px; height: 36px; border-radius: 50%; background: var(--rose); display: flex; align-items: center; justify-content: center; font-size: 16px; color: white; transition: transform 0.2s; }
  .cat-card:hover .cat-arrow { transform: translateX(4px); }

  /* OFFERS BANNER */
  .offers-banner { background: linear-gradient(135deg, var(--charcoal) 0%, #3D1A28 100%); margin: 0; padding: 60px 0; }
  .offers-inner { max-width: 1280px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 32px; }
  .offer-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius); padding: 32px; text-align: center; }
  .offer-pct { font-family: var(--ff-display); font-size: 52px; color: var(--gold); font-weight: 600; line-height: 1; }
  .offer-label { font-size: 18px; color: var(--white); margin-top: 8px; font-weight: 300; }
  .offer-cat { font-size: 13px; color: rgba(255,255,255,0.5); margin-top: 6px; letter-spacing: 1px; text-transform: uppercase; }
  .offer-btn { margin-top: 20px; background: var(--rose); color: white; border: none; padding: 10px 24px; border-radius: 4px; font-family: var(--ff-body); font-size: 13px; font-weight: 500; cursor: pointer; letter-spacing: 0.5px; transition: background 0.2s; }
  .offer-btn:hover { background: var(--rose-deep); }

  /* PRODUCTS GRID */
  .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }
  .prod-card { background: var(--white); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow); transition: transform 0.25s, box-shadow 0.25s; cursor: pointer; }
  .prod-card:hover { transform: translateY(-6px); box-shadow: 0 12px 40px rgba(26,26,46,0.14); }
  .prod-img-wrap { position: relative; aspect-ratio: 3/4; overflow: hidden; }
  .prod-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
  .prod-card:hover .prod-img-wrap img { transform: scale(1.06); }
  .prod-badge { position: absolute; top: 12px; left: 12px; background: var(--rose); color: white; font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 3px; letter-spacing: 0.5px; }
  .prod-badge.gold { background: var(--gold); }
  .prod-wishlist { position: absolute; top: 12px; right: 12px; width: 34px; height: 34px; border-radius: 50%; background: white; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); transition: all 0.2s; }
  .prod-wishlist:hover { background: var(--rose-light); }
  .prod-wishlist.liked { color: var(--rose); }
  .prod-info { padding: 16px; }
  .prod-cat { font-size: 11px; color: var(--rose); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 6px; }
  .prod-name { font-family: var(--ff-display); font-size: 17px; color: var(--charcoal); margin-bottom: 8px; line-height: 1.3; }
  .prod-rating { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--gray); margin-bottom: 12px; }
  .stars { color: #F5B842; letter-spacing: 1px; }
  .prod-bottom { display: flex; align-items: center; justify-content: space-between; }
  .prod-price { font-size: 20px; font-weight: 600; color: var(--charcoal); }
  .prod-price span { font-size: 13px; color: var(--gray); text-decoration: line-through; margin-left: 6px; font-weight: 400; }
  .prod-add { background: var(--rose); color: white; border: none; border-radius: 6px; padding: 8px 16px; font-family: var(--ff-body); font-size: 13px; font-weight: 500; cursor: pointer; transition: background 0.2s; }
  .prod-add:hover { background: var(--rose-deep); }

  /* PAGE LAYOUT */
  .page-wrap { max-width: 1280px; margin: 0 auto; padding: 40px 24px; }
  .page-title { font-family: var(--ff-display); font-size: 36px; color: var(--charcoal); margin-bottom: 8px; }
  .page-sub { color: var(--gray); font-size: 15px; margin-bottom: 40px; }

  /* FILTERS */
  .shop-layout { display: grid; grid-template-columns: 260px 1fr; gap: 32px; align-items: start; }
  .filters-panel { background: var(--white); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); position: sticky; top: 90px; }
  .filter-title { font-weight: 600; font-size: 15px; color: var(--charcoal); margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
  .filter-clear { font-size: 12px; color: var(--rose); cursor: pointer; font-weight: 400; }
  .filter-group { margin-bottom: 24px; }
  .filter-group-title { font-size: 13px; font-weight: 600; color: var(--charcoal); margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
  .filter-option { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; }
  .filter-option input { accent-color: var(--rose); cursor: pointer; }
  .filter-option label { font-size: 14px; color: var(--gray); cursor: pointer; }
  .price-range { display: flex; gap: 10px; align-items: center; }
  .price-input { flex: 1; padding: 8px 10px; border: 1px solid var(--border); border-radius: 6px; font-family: var(--ff-body); font-size: 13px; outline: none; }
  .price-input:focus { border-color: var(--rose); }
  .size-chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .size-chip { padding: 5px 12px; border: 1px solid var(--border); border-radius: 4px; font-size: 13px; cursor: pointer; transition: all 0.2s; color: var(--gray); }
  .size-chip.active { background: var(--rose); border-color: var(--rose); color: white; }
  .results-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .results-count { font-size: 14px; color: var(--gray); }
  .sort-select { border: 1px solid var(--border); border-radius: 6px; padding: 8px 12px; font-family: var(--ff-body); font-size: 13px; color: var(--charcoal); outline: none; cursor: pointer; }

  /* PRODUCT DETAIL */
  .detail-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
  .detail-gallery { display: grid; grid-template-rows: 1fr auto; gap: 12px; }
  .detail-main-img { border-radius: var(--radius); overflow: hidden; aspect-ratio: 3/4; }
  .detail-main-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
  .detail-main-img:hover img { transform: scale(1.04); }
  .detail-thumbs { display: flex; gap: 10px; }
  .detail-thumb { width: 72px; height: 90px; border-radius: 8px; overflow: hidden; cursor: pointer; border: 2px solid transparent; transition: border-color 0.2s; }
  .detail-thumb.active { border-color: var(--rose); }
  .detail-thumb img { width: 100%; height: 100%; object-fit: cover; }
  .detail-info { padding-top: 8px; }
  .detail-badge { display: inline-flex; background: var(--rose-light); color: var(--rose); font-size: 11px; font-weight: 600; padding: 4px 12px; border-radius: 3px; letter-spacing: 0.5px; margin-bottom: 16px; text-transform: uppercase; }
  .detail-name { font-family: var(--ff-display); font-size: 36px; color: var(--charcoal); margin-bottom: 12px; line-height: 1.2; }
  .detail-price-row { display: flex; align-items: baseline; gap: 12px; margin-bottom: 20px; }
  .detail-price { font-size: 32px; font-weight: 600; color: var(--charcoal); }
  .detail-old-price { font-size: 18px; color: var(--gray); text-decoration: line-through; }
  .detail-save { font-size: 14px; color: #22A047; font-weight: 500; }
  .detail-rating { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--border); }
  .detail-desc { font-size: 15px; color: var(--gray); line-height: 1.8; margin-bottom: 28px; }
  .detail-section-label { font-size: 13px; font-weight: 600; color: var(--charcoal); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; }
  .sizes-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 24px; }
  .size-btn { padding: 8px 18px; border: 1px solid var(--border); border-radius: 4px; font-family: var(--ff-body); font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; background: white; }
  .size-btn.active { background: var(--charcoal); border-color: var(--charcoal); color: white; }
  .qty-row { display: flex; align-items: center; gap: 0; margin-bottom: 28px; border: 1px solid var(--border); border-radius: 6px; width: fit-content; overflow: hidden; }
  .qty-btn { width: 40px; height: 40px; border: none; background: var(--gray-light); cursor: pointer; font-size: 18px; display: flex; align-items: center; justify-content: center; transition: background 0.2s; }
  .qty-btn:hover { background: var(--rose-light); }
  .qty-val { width: 50px; height: 40px; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 600; }
  .detail-actions { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-cart { background: var(--rose); color: white; border: none; padding: 14px 32px; border-radius: 4px; font-family: var(--ff-body); font-size: 14px; font-weight: 600; cursor: pointer; flex: 1; transition: background 0.2s; }
  .btn-cart:hover { background: var(--rose-deep); }
  .btn-wish { background: white; color: var(--charcoal); border: 1px solid var(--border); padding: 14px 20px; border-radius: 4px; font-family: var(--ff-body); font-size: 18px; cursor: pointer; transition: all 0.2s; }
  .btn-wish:hover { border-color: var(--rose); color: var(--rose); }

  /* CART */
  .cart-layout { display: grid; grid-template-columns: 1fr 360px; gap: 32px; align-items: start; }
  .cart-items { background: var(--white); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); }
  .cart-item { display: grid; grid-template-columns: 100px 1fr auto; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--border); align-items: center; }
  .cart-item:last-child { border-bottom: none; }
  .cart-item-img { width: 100px; height: 120px; border-radius: 8px; overflow: hidden; }
  .cart-item-img img { width: 100%; height: 100%; object-fit: cover; }
  .cart-item-name { font-family: var(--ff-display); font-size: 17px; color: var(--charcoal); margin-bottom: 4px; }
  .cart-item-meta { font-size: 13px; color: var(--gray); margin-bottom: 8px; }
  .cart-item-price { font-size: 18px; font-weight: 600; color: var(--rose); }
  .cart-item-remove { font-size: 12px; color: var(--gray); cursor: pointer; margin-top: 8px; display: inline-flex; align-items: center; gap: 4px; transition: color 0.2s; }
  .cart-item-remove:hover { color: var(--rose); }
  .cart-qty-row { display: flex; align-items: center; gap: 0; border: 1px solid var(--border); border-radius: 4px; width: fit-content; overflow: hidden; }
  .cart-qty-btn { width: 32px; height: 32px; border: none; background: var(--gray-light); cursor: pointer; font-size: 16px; }
  .cart-qty-val { width: 40px; height: 32px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 600; }
  .order-summary { background: var(--white); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); }
  .summary-title { font-family: var(--ff-display); font-size: 22px; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid var(--border); }
  .summary-row { display: flex; justify-content: space-between; font-size: 14px; color: var(--gray); margin-bottom: 12px; }
  .summary-row.total { font-size: 18px; color: var(--charcoal); font-weight: 600; padding-top: 12px; border-top: 1px solid var(--border); margin-top: 4px; }
  .checkout-btn { width: 100%; background: var(--rose); color: white; border: none; padding: 15px; border-radius: 4px; font-family: var(--ff-body); font-size: 15px; font-weight: 600; cursor: pointer; margin-top: 20px; letter-spacing: 0.5px; transition: background 0.2s; }
  .checkout-btn:hover { background: var(--rose-deep); }
  .empty-cart { text-align: center; padding: 60px 24px; }
  .empty-cart-icon { font-size: 64px; margin-bottom: 16px; }
  .empty-cart h3 { font-family: var(--ff-display); font-size: 24px; color: var(--charcoal); margin-bottom: 8px; }
  .empty-cart p { color: var(--gray); margin-bottom: 24px; }

  /* CHECKOUT */
  .checkout-layout { display: grid; grid-template-columns: 1fr 380px; gap: 32px; align-items: start; }
  .checkout-form-card { background: var(--white); border-radius: var(--radius); padding: 32px; box-shadow: var(--shadow); }
  .form-section-title { font-family: var(--ff-display); font-size: 20px; color: var(--charcoal); margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-group { margin-bottom: 16px; }
  .form-group.full { grid-column: span 2; }
  .form-label { font-size: 12px; font-weight: 600; color: var(--charcoal); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; display: block; }
  .form-input { width: 100%; padding: 11px 14px; border: 1px solid var(--border); border-radius: 6px; font-family: var(--ff-body); font-size: 14px; outline: none; transition: border 0.2s; background: var(--cream); }
  .form-input:focus { border-color: var(--rose); background: white; }
  .form-textarea { width: 100%; padding: 11px 14px; border: 1px solid var(--border); border-radius: 6px; font-family: var(--ff-body); font-size: 14px; outline: none; resize: vertical; min-height: 80px; transition: border 0.2s; background: var(--cream); }
  .form-textarea:focus { border-color: var(--rose); background: white; }
  .payment-options { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
  .payment-opt { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.2s; }
  .payment-opt.selected { border-color: var(--rose); background: var(--rose-light); }
  .payment-opt input { accent-color: var(--rose); }
  .payment-opt-info { flex: 1; }
  .payment-opt-name { font-size: 14px; font-weight: 500; color: var(--charcoal); }
  .payment-opt-desc { font-size: 12px; color: var(--gray); }
  .place-order-btn { width: 100%; background: var(--rose); color: white; border: none; padding: 16px; border-radius: 4px; font-family: var(--ff-body); font-size: 15px; font-weight: 600; cursor: pointer; margin-top: 24px; letter-spacing: 0.5px; transition: background 0.2s; }
  .place-order-btn:hover { background: var(--rose-deep); }

  /* AUTH PAGES */
  .auth-wrap { min-height: calc(100vh - var(--nav-h)); display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--cream) 0%, var(--rose-light) 100%); padding: 40px 24px; }
  .auth-card { background: white; border-radius: 20px; padding: 48px 40px; width: 100%; max-width: 440px; box-shadow: 0 20px 60px rgba(26,26,46,0.12); }
  .auth-logo { font-family: var(--ff-display); font-size: 26px; color: var(--rose); text-align: center; margin-bottom: 8px; }
  .auth-logo span { color: var(--gold); }
  .auth-subtitle { font-size: 14px; color: var(--gray); text-align: center; margin-bottom: 32px; }
  .auth-title { font-family: var(--ff-display); font-size: 28px; color: var(--charcoal); text-align: center; margin-bottom: 28px; }
  .auth-error { background: #FFF0F0; border: 1px solid #F5B8B8; border-radius: 6px; padding: 10px 14px; font-size: 13px; color: #C0392B; margin-bottom: 16px; }
  .auth-switch { text-align: center; font-size: 14px; color: var(--gray); margin-top: 20px; }
  .auth-switch a { color: var(--rose); cursor: pointer; font-weight: 500; text-decoration: none; }
  .auth-switch a:hover { text-decoration: underline; }

  /* CONTACT */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
  .contact-info { background: linear-gradient(135deg, var(--charcoal) 0%, #3D1A28 100%); border-radius: 20px; padding: 40px; color: white; }
  .contact-info-title { font-family: var(--ff-display); font-size: 28px; margin-bottom: 8px; }
  .contact-info-sub { font-size: 14px; color: rgba(255,255,255,0.6); margin-bottom: 32px; line-height: 1.7; }
  .contact-detail { display: flex; gap: 14px; margin-bottom: 24px; align-items: flex-start; }
  .contact-detail-icon { width: 40px; height: 40px; border-radius: 10px; background: rgba(200,68,90,0.25); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
  .contact-detail-label { font-size: 12px; color: rgba(255,255,255,0.5); margin-bottom: 2px; text-transform: uppercase; letter-spacing: 0.5px; }
  .contact-detail-value { font-size: 14px; color: rgba(255,255,255,0.9); line-height: 1.5; }
  .contact-form-card { background: var(--white); border-radius: 20px; padding: 40px; box-shadow: var(--shadow); }
  .map-embed { border-radius: 12px; overflow: hidden; margin-top: 32px; }
  .directions-btn { display: inline-flex; align-items: center; gap: 8px; background: var(--rose); color: white; border: none; padding: 10px 20px; border-radius: 6px; font-family: var(--ff-body); font-size: 13px; font-weight: 500; cursor: pointer; margin-top: 16px; text-decoration: none; }

  /* SUCCESS */
  .success-wrap { text-align: center; padding: 80px 24px; max-width: 600px; margin: 0 auto; }
  .success-icon { font-size: 72px; margin-bottom: 20px; }
  .success-title { font-family: var(--ff-display); font-size: 36px; color: var(--charcoal); margin-bottom: 12px; }
  .success-sub { font-size: 16px; color: var(--gray); line-height: 1.7; margin-bottom: 32px; }

  /* FOOTER */
  footer { background: var(--charcoal); color: rgba(255,255,255,0.7); padding: 60px 0 24px; margin-top: 80px; }
  .footer-inner { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 48px; }
  .footer-brand { }
  .footer-logo { font-family: var(--ff-display); font-size: 24px; color: var(--white); margin-bottom: 12px; }
  .footer-logo span { color: var(--gold); }
  .footer-brand p { font-size: 14px; line-height: 1.8; }
  .footer-socials { display: flex; gap: 10px; margin-top: 20px; }
  .social-btn { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s; font-size: 15px; text-decoration: none; color: white; }
  .social-btn:hover { background: var(--rose); }
  .footer-col-title { font-size: 13px; font-weight: 600; color: var(--white); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }
  .footer-link { font-size: 14px; color: rgba(255,255,255,0.55); cursor: pointer; margin-bottom: 10px; transition: color 0.2s; display: block; }
  .footer-link:hover { color: var(--gold); }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding-top: 20px; display: flex; justify-content: space-between; align-items: center; font-size: 13px; }

  /* TOAST */
  .toast-container { position: fixed; bottom: 24px; right: 24px; z-index: 1000; display: flex; flex-direction: column; gap: 10px; }
  .toast { background: var(--charcoal); color: white; padding: 12px 20px; border-radius: 8px; font-size: 14px; display: flex; align-items: center; gap: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.2); animation: slideIn 0.3s ease; max-width: 320px; }
  .toast.success { border-left: 3px solid #22A047; }
  .toast.error { border-left: 3px solid var(--rose); }
  @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .hero-inner { grid-template-columns: 1fr; }
    .hero-img-grid { display: none; }
    .cats-grid { grid-template-columns: repeat(2, 1fr); }
    .offers-inner { grid-template-columns: 1fr 1fr; }
    .shop-layout { grid-template-columns: 1fr; }
    .filters-panel { position: static; }
    .detail-layout, .cart-layout, .checkout-layout, .contact-grid { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .nav-links { display: none; }
    .nav-search { max-width: 180px; }
  }
  @media (max-width: 600px) {
    .cats-grid { grid-template-columns: 1fr 1fr; }
    .offers-inner { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; }
    .form-grid { grid-template-columns: 1fr; }
    .form-group.full { grid-column: span 1; }
    .hero-inner { padding: 48px 20px; }
    .auth-card { padding: 32px 24px; }
  }

  /* MISC */
  .breadcrumb { font-size: 13px; color: var(--gray); margin-bottom: 24px; }
  .breadcrumb span { color: var(--rose); }
  .divider { height: 1px; background: var(--border); margin: 0; }
  .tag { display: inline-flex; background: var(--rose-light); color: var(--rose); font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 3px; letter-spacing: 0.5px; text-transform: uppercase; }
`;

// ─── TOAST COMPONENT ────────────────────────────────────────────────────────
function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{t.type === "success" ? "✓" : "✗"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── NAV COMPONENT ──────────────────────────────────────────────────────────
function Nav({ page, setPage, cart, user, setUser, search, setSearch }) {
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="logo" onClick={() => setPage("home")}>VSS <span>Textiles</span></div>
        <div className="nav-links">
          {["home","shop","contact"].map(p => (
            <div key={p} className={`nav-link ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>
              {p === "home" ? "Home" : p === "shop" ? "Shop" : "Contact"}
            </div>
          ))}
        </div>
        <div className="nav-search">
          <input placeholder="Search products..." value={search} onChange={e => { setSearch(e.target.value); setPage("shop"); }} />
          <span className="nav-search-icon">🔍</span>
        </div>
        <div className="nav-actions">
          {user ? (
            <>
              <button className="nav-btn" onClick={() => setPage("orders")}>👤 {user.name.split(" ")[0]}</button>
              <button className="nav-btn" onClick={() => setUser(null)}>Logout</button>
            </>
          ) : (
            <button className="nav-btn" onClick={() => setPage("login")}>Login</button>
          )}
          <button className="nav-btn cart-btn" onClick={() => setPage("cart")}>
            🛍️ Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({ setPage, addToCart, wishlist, toggleWish }) {
  const catImages = [
    { name: "Kurtis", count: "42 styles", img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80" },
    { name: "Tops", count: "28 styles", img: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&q=80" },
    { name: "Suits", count: "35 styles", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80" },
    { name: "Sarees", count: "19 styles", img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80" },
  ];
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-pattern" />
        <div className="hero-inner">
          <div>
            <div className="hero-tag">✦ New Collection 2025</div>
            <h1 className="hero-title">Elegance in Every <em>Thread</em></h1>
            <p className="hero-sub">Discover handcrafted women's fashion from the textile capital of India. From luxurious sarees to contemporary kurtis — crafted with love in Surat.</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => setPage("shop")}>Shop Now</button>
              <button className="btn-outline" onClick={() => setPage("contact")}>Visit Store</button>
            </div>
            <div className="hero-stats">
              {[["500+","Products"],["10K+","Happy Customers"],["15+","Years Trust"]].map(([n,l]) => (
                <div key={l}>
                  <div className="hero-stat-num">{n}</div>
                  <div className="hero-stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-img-grid">
            {catImages.map(c => (
              <div key={c.name} className="hero-img-card" onClick={() => setPage("shop")}>
                <img src={c.img} alt={c.name} />
                <div className="hero-img-overlay"><div className="hero-img-label">{c.name}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <div className="section">
        <div className="section-header">
          <div className="section-eyebrow">Browse by Category</div>
          <h2 className="section-title">Shop Our Collections</h2>
          <p className="section-sub">Curated styles for every occasion</p>
        </div>
        <div className="cats-grid">
          {catImages.map(c => (
            <div key={c.name} className="cat-card" onClick={() => setPage("shop")}>
              <img src={c.img} alt={c.name} />
              <div className="cat-overlay">
                <div className="cat-name">{c.name}</div>
                <div className="cat-count">{c.count}</div>
                <div className="cat-arrow">→</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* OFFERS */}
      <div className="offers-banner">
        <div className="offers-inner">
          {[["20%","OFF","On all Kurtis"],["30%","OFF","On Suit Sets"],["15%","OFF","On Sarees"]].map(([p, o, c]) => (
            <div key={c} className="offer-card">
              <div className="offer-pct">{p}</div>
              <div className="offer-label">{o}</div>
              <div className="offer-cat">{c}</div>
              <button className="offer-btn" onClick={() => setPage("shop")}>Shop Now</button>
            </div>
          ))}
        </div>
      </div>

      {/* TRENDING */}
      <div className="section">
        <div className="section-header">
          <div className="section-eyebrow">Trending Now</div>
          <h2 className="section-title">Our Best Sellers</h2>
          <p className="section-sub">Loved by thousands of women across India</p>
        </div>
        <div className="products-grid">
          {PRODUCTS.slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} setPage={setPage} wishlist={wishlist} toggleWish={toggleWish} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button className="btn-primary" onClick={() => setPage("shop")}>View All Products</button>
        </div>
      </div>

      {/* TRUST BADGES */}
      <div style={{ background: "var(--white)", padding: "40px 0", borderTop: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center" }}>
          {[["🚚","Free Shipping","On orders above ₹999"],["↩️","Easy Returns","7-day hassle-free returns"],["🔒","Secure Payments","100% safe & encrypted"],["✨","100% Genuine","Authentic products only"]].map(([ic, t, s]) => (
            <div key={t}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{ic}</div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "var(--charcoal)", marginBottom: 4 }}>{t}</div>
              <div style={{ fontSize: 13, color: "var(--gray)" }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────
function ProductCard({ product: p, addToCart, setPage, wishlist, toggleWish }) {
  const isWished = wishlist.includes(p.id);
  const oldPrice = Math.round(p.price * 1.25);
  return (
    <div className="prod-card">
      <div className="prod-img-wrap" onClick={() => setPage(`product-${p.id}`)}>
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.badge && <div className={`prod-badge ${p.badge === "Premium" || p.badge === "Exclusive" ? "gold" : ""}`}>{p.badge}</div>}
        <button className={`prod-wishlist ${isWished ? "liked" : ""}`} onClick={e => { e.stopPropagation(); toggleWish(p.id); }}>
          {isWished ? "♥" : "♡"}
        </button>
      </div>
      <div className="prod-info">
        <div className="prod-cat">{p.category}</div>
        <div className="prod-name" onClick={() => setPage(`product-${p.id}`)}>{p.name}</div>
        <div className="prod-rating">
          <span className="stars">{"★".repeat(Math.round(p.rating))}</span>
          <span>{p.rating} ({p.reviews})</span>
        </div>
        <div className="prod-bottom">
          <div className="prod-price">
            ₹{p.price.toLocaleString()}
            <span>₹{oldPrice.toLocaleString()}</span>
          </div>
          <button className="prod-add" onClick={() => addToCart(p, p.sizes[0], 1)}>Add +</button>
        </div>
      </div>
    </div>
  );
}

// ─── SHOP PAGE ───────────────────────────────────────────────────────────────
function ShopPage({ addToCart, setPage, wishlist, toggleWish, search }) {
  const [cat, setCat] = useState("All");
  const [sizes, setSizes] = useState([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState("default");

  const toggleSize = s => setSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const filtered = PRODUCTS.filter(p => {
    if (cat !== "All" && p.category !== cat) return false;
    if (sizes.length && !sizes.some(s => p.sizes.includes(s))) return false;
    if (priceMin && p.price < +priceMin) return false;
    if (priceMax && p.price > +priceMax) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.category.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="page-wrap">
      <div className="breadcrumb">Home › <span>Shop</span></div>
      <h1 className="page-title">Shop All</h1>
      <p className="page-sub">{filtered.length} products found</p>
      <div className="shop-layout">
        <aside className="filters-panel">
          <div className="filter-title">
            Filters
            <span className="filter-clear" onClick={() => { setCat("All"); setSizes([]); setPriceMin(""); setPriceMax(""); }}>Clear all</span>
          </div>
          <div className="filter-group">
            <div className="filter-group-title">Category</div>
            {CATEGORIES.map(c => (
              <div key={c} className="filter-option">
                <input type="radio" id={c} name="cat" checked={cat === c} onChange={() => setCat(c)} />
                <label htmlFor={c}>{c}</label>
              </div>
            ))}
          </div>
          <div className="filter-group">
            <div className="filter-group-title">Price Range (₹)</div>
            <div className="price-range">
              <input className="price-input" placeholder="Min" value={priceMin} onChange={e => setPriceMin(e.target.value)} />
              <span style={{ color: "var(--gray)", fontSize: 13 }}>–</span>
              <input className="price-input" placeholder="Max" value={priceMax} onChange={e => setPriceMax(e.target.value)} />
            </div>
          </div>
          <div className="filter-group">
            <div className="filter-group-title">Size</div>
            <div className="size-chips">
              {["S","M","L","XL","Free Size"].map(s => (
                <div key={s} className={`size-chip ${sizes.includes(s) ? "active" : ""}`} onClick={() => toggleSize(s)}>{s}</div>
              ))}
            </div>
          </div>
        </aside>
        <div>
          <div className="results-header">
            <div className="results-count">{filtered.length} products</div>
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="default">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--gray)" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p>No products found. Try different filters.</p>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} setPage={setPage} wishlist={wishlist} toggleWish={toggleWish} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL PAGE ────────────────────────────────────────────────────
function ProductDetailPage({ productId, addToCart, setPage, wishlist, toggleWish, showToast }) {
  const product = PRODUCTS.find(p => p.id === productId);
  const [selSize, setSelSize] = useState(product?.sizes[0] || "M");
  const [qty, setQty] = useState(1);
  const isWished = wishlist.includes(product?.id);
  const oldPrice = product ? Math.round(product.price * 1.25) : 0;
  const save = oldPrice - (product?.price || 0);

  if (!product) return <div className="page-wrap"><p>Product not found.</p></div>;

  return (
    <div className="page-wrap">
      <div className="breadcrumb">Home › <span style={{ cursor: "pointer" }} onClick={() => setPage("shop")}>Shop</span> › <span>{product.name}</span></div>
      <div className="detail-layout">
        <div>
          <div className="detail-main-img">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="detail-thumbs" style={{ marginTop: 12 }}>
            {[product.image, product.image, product.image].map((img, i) => (
              <div key={i} className={`detail-thumb ${i === 0 ? "active" : ""}`}>
                <img src={img} alt={`view-${i}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="detail-info">
          {product.badge && <div className="detail-badge">{product.badge}</div>}
          <h1 className="detail-name">{product.name}</h1>
          <div className="detail-price-row">
            <div className="detail-price">₹{product.price.toLocaleString()}</div>
            <div className="detail-old-price">₹{oldPrice.toLocaleString()}</div>
            <div className="detail-save">Save ₹{save.toLocaleString()}</div>
          </div>
          <div className="detail-rating">
            <span className="stars">{"★".repeat(Math.round(product.rating))}</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{product.rating}</span>
            <span style={{ fontSize: 14, color: "var(--gray)" }}>({product.reviews} reviews)</span>
          </div>
          <p className="detail-desc">{product.description}</p>
          <div className="detail-section-label">Select Size</div>
          <div className="sizes-row">
            {product.sizes.map(s => (
              <button key={s} className={`size-btn ${selSize === s ? "active" : ""}`} onClick={() => setSelSize(s)}>{s}</button>
            ))}
          </div>
          <div className="detail-section-label">Quantity</div>
          <div className="qty-row">
            <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
            <div className="qty-val">{qty}</div>
            <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
          </div>
          <div className="detail-actions">
            <button className="btn-cart" onClick={() => { addToCart(product, selSize, qty); showToast(`${product.name} added to cart!`, "success"); }}>
              Add to Cart
            </button>
            <button className={`btn-wish ${isWished ? "liked" : ""}`} onClick={() => toggleWish(product.id)}>
              {isWished ? "♥" : "♡"}
            </button>
          </div>
          <div style={{ marginTop: 24, padding: 16, background: "var(--cream)", borderRadius: 8 }}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["🚚 Free delivery above ₹999","↩️ 7-day returns","✓ 100% Genuine"].map(t => (
                <span key={t} style={{ fontSize: 13, color: "var(--gray)" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      <div style={{ marginTop: 60 }}>
        <h2 style={{ fontFamily: "var(--ff-display)", fontSize: 28, marginBottom: 32, textAlign: "center" }}>You Might Also Like</h2>
        <div className="products-grid">
          {PRODUCTS.filter(p => p.id !== productId && p.category === product.category).slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} setPage={setPage} wishlist={wishlist} toggleWish={toggleWish} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ───────────────────────────────────────────────────────────────
function CartPage({ cart, updateCart, removeFromCart, setPage }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 999 ? 0 : 80;
  const total = subtotal + shipping;
  if (cart.length === 0) return (
    <div className="page-wrap">
      <div className="empty-cart">
        <div className="empty-cart-icon">🛍️</div>
        <h3>Your Cart is Empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <button className="btn-primary" onClick={() => setPage("shop")}>Continue Shopping</button>
      </div>
    </div>
  );
  return (
    <div className="page-wrap">
      <div className="breadcrumb">Home › <span>Cart</span></div>
      <h1 className="page-title">Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          <h2 style={{ fontFamily: "var(--ff-display)", fontSize: 20, marginBottom: 4, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
            {cart.length} Item{cart.length > 1 ? "s" : ""}
          </h2>
          {cart.map(item => (
            <div key={`${item.id}-${item.size}`} className="cart-item">
              <div className="cart-item-img" onClick={() => setPage(`product-${item.id}`)} style={{ cursor: "pointer" }}>
                <img src={item.image} alt={item.name} />
              </div>
              <div>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-meta">Size: {item.size} · {item.category}</div>
                <div className="cart-qty-row">
                  <button className="cart-qty-btn" onClick={() => updateCart(item.id, item.size, item.qty - 1)}>−</button>
                  <div className="cart-qty-val">{item.qty}</div>
                  <button className="cart-qty-btn" onClick={() => updateCart(item.id, item.size, item.qty + 1)}>+</button>
                </div>
                <div className="cart-item-remove" onClick={() => removeFromCart(item.id, item.size)}>✕ Remove</div>
              </div>
              <div>
                <div className="cart-item-price">₹{(item.price * item.qty).toLocaleString()}</div>
                <div style={{ fontSize: 12, color: "var(--gray)", marginTop: 4 }}>₹{item.price.toLocaleString()} each</div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className="order-summary">
            <div className="summary-title">Order Summary</div>
            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span></div>
            {subtotal > 0 && subtotal < 999 && <div style={{ fontSize: 12, color: "var(--rose)", marginBottom: 8 }}>Add ₹{(999 - subtotal).toLocaleString()} more for free shipping!</div>}
            <div className="summary-row"><span>Taxes (5% GST)</span><span>₹{Math.round(subtotal * 0.05).toLocaleString()}</span></div>
            <div className="summary-row total"><span>Total</span><span>₹{(total + Math.round(subtotal * 0.05)).toLocaleString()}</span></div>
            <button className="checkout-btn" onClick={() => setPage("checkout")}>Proceed to Checkout →</button>
            <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "var(--gray)" }}>🔒 Secure Checkout</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ───────────────────────────────────────────────────────────
function CheckoutPage({ cart, setPage, user, clearCart, showToast }) {
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: "", address: "", city: "Surat", state: "Gujarat", pincode: "", payment: "cod" });
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal + (subtotal > 999 ? 0 : 80) + Math.round(subtotal * 0.05);

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address || !form.pincode) { showToast("Please fill all required fields", "error"); return; }
    clearCart();
    setPage("order-success");
  };

  return (
    <div className="page-wrap">
      <div className="breadcrumb">Home › Cart › <span>Checkout</span></div>
      <h1 className="page-title">Checkout</h1>
      <div className="checkout-layout">
        <div>
          <div className="checkout-form-card">
            <div className="form-section-title">Delivery Address</div>
            <div className="form-grid">
              {[["name","Full Name *","text",false],["email","Email *","email",false],["phone","Phone *","tel",false],["pincode","Pincode *","text",false]].map(([k,l,t,full]) => (
                <div key={k} className={`form-group ${full ? "full" : ""}`}>
                  <label className="form-label">{l}</label>
                  <input className="form-input" type={t} value={form[k]} onChange={e => setForm(f => ({...f, [k]: e.target.value}))} placeholder={l.replace(" *","")} />
                </div>
              ))}
              <div className="form-group full">
                <label className="form-label">Address *</label>
                <textarea className="form-textarea" value={form.address} onChange={e => setForm(f => ({...f, address: e.target.value}))} placeholder="House no, Street, Area" />
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">State</label>
                <input className="form-input" value={form.state} onChange={e => setForm(f => ({...f, state: e.target.value}))} />
              </div>
            </div>
          </div>

          <div className="checkout-form-card" style={{ marginTop: 20 }}>
            <div className="form-section-title">Payment Method</div>
            <div className="payment-options">
              {[["cod","Cash on Delivery","Pay when your order arrives"],["online","Online Payment","UPI, Cards, Net Banking"]].map(([v,n,d]) => (
                <div key={v} className={`payment-opt ${form.payment === v ? "selected" : ""}`} onClick={() => setForm(f => ({...f, payment: v}))}>
                  <input type="radio" name="payment" value={v} checked={form.payment === v} onChange={() => {}} />
                  <div className="payment-opt-info">
                    <div className="payment-opt-name">{n}</div>
                    <div className="payment-opt-desc">{d}</div>
                  </div>
                  <span style={{ fontSize: 20 }}>{v === "cod" ? "💵" : "💳"}</span>
                </div>
              ))}
            </div>
            <button className="place-order-btn" onClick={handleSubmit}>Place Order • ₹{total.toLocaleString()}</button>
          </div>
        </div>

        <div className="order-summary">
          <div className="summary-title">Order Summary</div>
          {cart.map(i => (
            <div key={`${i.id}-${i.size}`} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
              <img src={i.image} alt={i.name} style={{ width: 50, height: 60, borderRadius: 6, objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--charcoal)" }}>{i.name}</div>
                <div style={{ fontSize: 12, color: "var(--gray)" }}>Size: {i.size} × {i.qty}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>₹{(i.price * i.qty).toLocaleString()}</div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12, marginTop: 4 }}>
            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{subtotal > 999 ? "FREE" : "₹80"}</span></div>
            <div className="summary-row"><span>GST (5%)</span><span>₹{Math.round(subtotal * 0.05).toLocaleString()}</span></div>
            <div className="summary-row total"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ORDER SUCCESS ───────────────────────────────────────────────────────────
function OrderSuccessPage({ setPage }) {
  return (
    <div className="page-wrap">
      <div className="success-wrap">
        <div className="success-icon">🎉</div>
        <h1 className="success-title">Order Placed!</h1>
        <p className="success-sub">Thank you for shopping with VSS Textiles! Your order has been confirmed and will be delivered within 3–5 business days.</p>
        <div style={{ background: "var(--rose-light)", border: "1px solid var(--border)", borderRadius: 10, padding: "20px 24px", marginBottom: 32 }}>
          <div style={{ fontSize: 14, color: "var(--gray)", marginBottom: 4 }}>Order ID</div>
          <div style={{ fontFamily: "var(--ff-display)", fontSize: 22, color: "var(--rose)", fontWeight: 600 }}>VSS{Math.floor(Math.random() * 90000 + 10000)}</div>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => setPage("shop")}>Continue Shopping</button>
          <button className="btn-outline" style={{ color: "var(--charcoal)", borderColor: "var(--border)" }} onClick={() => setPage("home")}>Back to Home</button>
        </div>
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ──────────────────────────────────────────────────────────────
function LoginPage({ setPage, setUser, showToast }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setErr("");
    if (!form.email || !form.password) { setErr("Please fill all fields."); return; }
    if (!form.email.includes("@")) { setErr("Enter a valid email."); return; }
    if (form.password.length < 6) { setErr("Password must be at least 6 characters."); return; }
    setLoading(true);
    setTimeout(() => {
      setUser({ name: form.email.split("@")[0].replace(/\./g," ").replace(/\b\w/g, c => c.toUpperCase()), email: form.email });
      showToast("Welcome back!", "success");
      setPage("home");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">VSS <span>Textiles</span></div>
        <div className="auth-subtitle">Surat, Gujarat — Est. 2010</div>
        <h2 className="auth-title">Welcome Back</h2>
        {err && <div className="auth-error">{err}</div>}
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} />
        </div>
        <button className="btn-primary" style={{ width: "100%", marginTop: 8 }} onClick={handleLogin} disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
        <div className="auth-switch">Don't have an account? <a onClick={() => setPage("signup")}>Sign up</a></div>
      </div>
    </div>
  );
}

// ─── SIGNUP PAGE ─────────────────────────────────────────────────────────────
function SignupPage({ setPage, setUser, showToast }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = () => {
    setErr("");
    if (!form.name || !form.email || !form.password || !form.confirm) { setErr("Please fill all fields."); return; }
    if (!form.email.includes("@")) { setErr("Enter a valid email."); return; }
    if (form.password.length < 6) { setErr("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setErr("Passwords do not match."); return; }
    setLoading(true);
    setTimeout(() => {
      setUser({ name: form.name, email: form.email });
      showToast("Account created successfully!", "success");
      setPage("home");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">VSS <span>Textiles</span></div>
        <div className="auth-subtitle">Create your account</div>
        <h2 className="auth-title">Join Us</h2>
        {err && <div className="auth-error">{err}</div>}
        {[["name","Full Name","text","Your full name"],["email","Email","email","you@email.com"],["password","Password","password","Min. 6 characters"],["confirm","Confirm Password","password","Re-enter password"]].map(([k,l,t,ph]) => (
          <div key={k} className="form-group">
            <label className="form-label">{l}</label>
            <input className="form-input" type={t} placeholder={ph} value={form[k]} onChange={e => setForm(f => ({...f, [k]: e.target.value}))} />
          </div>
        ))}
        <button className="btn-primary" style={{ width: "100%", marginTop: 8 }} onClick={handleSignup} disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </button>
        <div className="auth-switch">Already have an account? <a onClick={() => setPage("login")}>Sign in</a></div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────
function ContactPage({ showToast }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) { showToast("Please fill all required fields.", "error"); return; }
    showToast("Message sent! We'll get back to you soon.", "success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };
  return (
    <div className="page-wrap">
      <div className="breadcrumb">Home › <span>Contact</span></div>
      <h1 className="page-title">Get in Touch</h1>
      <p className="page-sub">We'd love to hear from you. Visit us or drop a message below.</p>
      <div className="contact-grid">
        <div>
          <div className="contact-info">
            <h2 className="contact-info-title">VSS Textiles</h2>
            <p className="contact-info-sub">Your go-to destination for premium women's fashion in Surat. We offer an extensive collection of kurtis, sarees, suits, and more.</p>
            {[["📍","Address","Ground Floor, BRC Laxminarayan Industrial Estate, Y 22-23, Baroda Rayon Corporation, Jeevan Jyothi Nagar, Udhana, Surat, Gujarat 394210"],["📞","Phone","+91 98765 43210"],["✉️","Email","info@vsstextiles.com"],["🕐","Business Hours","Monday – Saturday: 9:30 AM – 8:00 PM\nSunday: 10:00 AM – 6:00 PM"]].map(([ic, lbl, val]) => (
              <div key={lbl} className="contact-detail">
                <div className="contact-detail-icon">{ic}</div>
                <div>
                  <div className="contact-detail-label">{lbl}</div>
                  <div className="contact-detail-value" style={{ whiteSpace: "pre-line" }}>{val}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 24 }}>
              <div className="contact-detail-label" style={{ color: "rgba(255,255,255,0.5)", marginBottom: 12 }}>Follow us</div>
              <div style={{ display: "flex", gap: 10 }}>
                {["📘 Facebook","📸 Instagram","🎵 YouTube"].map(s => (
                  <div key={s} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "rgba(255,255,255,0.8)", cursor: "pointer", transition: "background 0.2s" }}>{s}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="map-embed" style={{ marginTop: 24 }}>
            <iframe
              title="VSS Textiles Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.127456584219!2d72.84356047583!3d21.178419682511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04ef7ead1a985%3A0xa4f97b8dc3563a4e!2sUdhna%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="260"
              style={{ border: 0, borderRadius: 12 }}
              allowFullScreen
              loading="lazy"
            />
            <a
              className="directions-btn"
              href="https://maps.google.com/maps?q=Udhna+Surat+Gujarat"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 Get Directions
            </a>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="form-section-title">Send us a Message</div>
          {[["name","Your Name *","text"],["email","Email *","email"],["subject","Subject","text"]].map(([k,l,t]) => (
            <div key={k} className="form-group">
              <label className="form-label">{l}</label>
              <input className="form-input" type={t} placeholder={l.replace(" *","")} value={form[k]} onChange={e => setForm(f => ({...f, [k]: e.target.value}))} />
            </div>
          ))}
          <div className="form-group">
            <label className="form-label">Message *</label>
            <textarea className="form-textarea" style={{ minHeight: 140 }} placeholder="Tell us how we can help..." value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} />
          </div>
          <button className="btn-primary" style={{ width: "100%" }} onClick={handleSubmit}>Send Message</button>
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">VSS <span>Textiles</span></div>
            <p>Premium women's fashion from the textile capital of India — Surat, Gujarat. Crafted with love, worn with pride.</p>
            <div className="footer-socials">
              {["f","in","yt","tw"].map(s => <a key={s} className="social-btn">{s === "f" ? "f" : s === "in" ? "in" : s === "yt" ? "▶" : "tw"}</a>)}
            </div>
          </div>
          <div>
            <div className="footer-col-title">Shop</div>
            {["Kurtis","Tops","Suits","Sarees","New Arrivals","Sale"].map(l => <div key={l} className="footer-link" onClick={() => setPage("shop")}>{l}</div>)}
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            {["About Us","Our Story","Careers","Press","Blog"].map(l => <div key={l} className="footer-link">{l}</div>)}
          </div>
          <div>
            <div className="footer-col-title">Support</div>
            {["Contact Us","Returns & Exchanges","Shipping Policy","Size Guide","FAQs"].map(l => <div key={l} className="footer-link" onClick={l === "Contact Us" ? () => setPage("contact") : undefined}>{l}</div>)}
            <div style={{ marginTop: 20, fontSize: 13, color: "rgba(255,255,255,0.4)" }}>📍 Udhna, Surat, Gujarat 394210</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>🕐 9:30 AM – 8:00 PM</div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 VSS Textiles. All rights reserved.</span>
          <div style={{ display: "flex", gap: 16 }}>
            {["Privacy Policy","Terms of Service","Cookies"].map(l => <span key={l} style={{ cursor: "pointer" }}>{l}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const [toasts, setToasts] = useState([]);

  const showToast = (msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };

  const addToCart = (product, size, qty = 1) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id && i.size === size);
      if (exists) return prev.map(i => i.id === product.id && i.size === size ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, size, qty }];
    });
    showToast(`${product.name} added to cart!`, "success");
  };

  const updateCart = (id, size, qty) => {
    if (qty <= 0) { removeFromCart(id, size); return; }
    setCart(prev => prev.map(i => i.id === id && i.size === size ? { ...i, qty } : i));
  };

  const removeFromCart = (id, size) => {
    setCart(prev => prev.filter(i => !(i.id === id && i.size === size)));
    showToast("Item removed from cart", "error");
  };

  const toggleWish = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    showToast(wishlist.includes(id) ? "Removed from wishlist" : "Added to wishlist ♥", "success");
  };

  const clearCart = () => setCart([]);

  // Parse product page
  let productId = null;
  if (page.startsWith("product-")) productId = parseInt(page.split("-")[1]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  useEffect(() => { scrollToTop(); }, [page]);

  return (
    <>
      <style>{css}</style>
      <Nav page={page} setPage={setPage} cart={cart} user={user} setUser={setUser} search={search} setSearch={setSearch} />
      <main>
        {page === "home" && <HomePage setPage={setPage} addToCart={addToCart} wishlist={wishlist} toggleWish={toggleWish} />}
        {page === "shop" && <ShopPage addToCart={addToCart} setPage={setPage} wishlist={wishlist} toggleWish={toggleWish} search={search} />}
        {productId && <ProductDetailPage productId={productId} addToCart={addToCart} setPage={setPage} wishlist={wishlist} toggleWish={toggleWish} showToast={showToast} />}
        {page === "cart" && <CartPage cart={cart} updateCart={updateCart} removeFromCart={removeFromCart} setPage={setPage} />}
        {page === "checkout" && <CheckoutPage cart={cart} setPage={setPage} user={user} clearCart={clearCart} showToast={showToast} />}
        {page === "order-success" && <OrderSuccessPage setPage={setPage} />}
        {page === "login" && <LoginPage setPage={setPage} setUser={setUser} showToast={showToast} />}
        {page === "signup" && <SignupPage setPage={setPage} setUser={setUser} showToast={showToast} />}
        {page === "contact" && <ContactPage showToast={showToast} />}
      </main>
      {!["login","signup","order-success"].includes(page) && !page.startsWith("product-") && <Footer setPage={setPage} />}
      {page.startsWith("product-") && <Footer setPage={setPage} />}
      <Toast toasts={toasts} />
    </>
  );
}
