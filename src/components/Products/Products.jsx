'use client';

import Link from 'next/link';
import './Products.css';

const productCategories = [
    {
        id: 'copper',
        title: 'Copper Components',
        description: 'High-grade copper parts for diverse industrial applications.',
        image: '/images/copper.jpg' // Placeholder path
    },
    {
        id: 'fasteners',
        title: 'Fasteners Parts',
        description: 'Precision-engineered screws, bolts, and industrial fasteners.',
        image: '/images/fasteners.jpg'
    },
    {
        id: 'electrical',
        title: 'Electrical Components',
        description: 'Conductive brass parts for electrical and electronic assemblies.',
        image: '/images/electrical.jpg'
    },
    {
        id: 'automobile',
        title: 'Automobiles Components',
        description: 'Durable automotive parts meeting strict industry standards.',
        image: '/images/auto.jpg'
    },
    {
        id: 'aluminium',
        title: 'Aluminium Component',
        description: 'Lightweight and robust aluminium components for specialized needs.',
        image: '/images/aluminium.jpg'
    }
];

export default function Products() {
    return (
        <section className="products" id="products">
            <div className="products__container">

                <div className="products__header">
                    <span className="products__label">Our Range</span>
                    <h2 className="products__title">Precision Manufacturers</h2>
                    <p className="products__subtitle">
                        Explore our comprehensive range of high-quality components designed for performance and durability.
                    </p>
                </div>

                <div className="products__grid">
                    {productCategories.map((product) => (
                        <div key={product.id} className="product-card">
                            <div className="product-card__image-wrapper">
                                {/* Visual placeholder ensuring industrial look */}
                                <div className={`product-card__placeholder product-card__placeholder--${product.id}`} />
                                <div className="product-card__overlay">
                                    <Link href={`/${product.id}`} className="btn btn-outline product-card__btn">
                                        View Specs
                                    </Link>
                                </div>
                            </div>
                            <div className="product-card__content">
                                <h3 className="product-card__title">{product.title}</h3>
                                <p className="product-card__desc">{product.description}</p>
                                <div className="product-card__footer">
                                    <span className="product-card__arrow">→</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="products__action">
                    <Link href="/products" className="btn btn-primary">
                        View All Products
                    </Link>
                </div>

            </div>
        </section>
    );
}
