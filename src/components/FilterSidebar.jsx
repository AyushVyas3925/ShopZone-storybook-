import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    setCategory,
    setPriceRange,
    setMinRating,
    setSortBy,
    setSearchQuery,
    resetFilters
} from '../store/slices/filterSlice';
import Button from './Button/Button';
import Input from './Input/Input';
import Select from './Select/Select';

function FilterSidebar() {
    const dispatch = useDispatch();
    const filters = useSelector(state => state.filters);
    const { items: products } = useSelector(state => state.products);

    // Generate dynamic categories from products list
    const categories = useMemo(() => {
        const uniqueCategories = ['all', ...new Set(products.map(p => p.category))];
        return uniqueCategories.map(cat => ({
            value: cat,
            label: cat === 'all' ? 'All Categories' : cat.replace(/-/g, ' ')
        }));
    }, [products]);

    const handleCategoryChange = (e) => {
        dispatch(setCategory(e.target.value));
    };

    const handlePriceChange = (e) => {
        const value = parseInt(e.target.value);
        dispatch(setPriceRange({ ...filters.priceRange, max: value }));
    };

    const handleRatingChange = (e) => {
        dispatch(setMinRating(parseInt(e.target.value)));
    };

    const handleSortChange = (e) => {
        dispatch(setSortBy(e.target.value));
    };

    const handleSearchChange = (e) => {
        dispatch(setSearchQuery(e.target.value));
    };

    const handleReset = () => {
        dispatch(resetFilters());
    };

    return (
        <aside style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '24px',
            width: '280px',
            position: 'sticky',
            top: '100px'
        }}>
            <h3 style={{
                fontSize: '1.3rem',
                marginBottom: '20px',
                background: 'var(--subheading-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Filters
            </h3>

            {/* Search */}
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Search Products
                </label>
                <Input
                    type="text"
                    placeholder="Search..."
                    value={filters.searchQuery}
                    onChange={handleSearchChange}
                    style={{ fontSize: '0.95rem' }}
                />
            </div>

            {/* Category */}
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Category
                </label>
                <Select
                    value={filters.selectedCategory}
                    onChange={handleCategoryChange}
                    options={categories}
                    style={{ fontSize: '0.95rem', textTransform: 'capitalize' }}
                />
            </div>

            {/* Price Range */}
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Price: ${filters.priceRange.min} - ${filters.priceRange.max}
                </label>
                <input
                    type="range"
                    min="0"
                    max="2000"
                    value={filters.priceRange.max}
                    onChange={handlePriceChange}
                    style={{
                        width: '100%',
                        cursor: 'pointer'
                    }}
                />
            </div>

            {/* Rating */}
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Minimum Rating: {filters.minRating}⭐
                </label>
                <Select
                    value={filters.minRating}
                    onChange={handleRatingChange}
                    options={[
                        { value: 0, label: 'All Ratings' },
                        { value: 1, label: '1⭐ and up' },
                        { value: 2, label: '2⭐ and up' },
                        { value: 3, label: '3⭐ and up' },
                        { value: 4, label: '4⭐ and up' },
                        { value: 5, label: '5⭐' },
                    ]}
                    style={{ fontSize: '0.95rem' }}
                />
            </div>

            {/* Sort */}
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Sort By
                </label>
                <Select
                    value={filters.sortBy}
                    onChange={handleSortChange}
                    options={[
                        { value: 'default', label: 'Default' },
                        { value: 'price-asc', label: 'Price: Low to High' },
                        { value: 'price-desc', label: 'Price: High to Low' },
                        { value: 'rating', label: 'Highest Rated' },
                    ]}
                    style={{ fontSize: '0.95rem' }}
                />
            </div>

            {/* Reset Button */}
            <Button
                variant="primary"
                onClick={handleReset}
                style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    marginTop: '10px'
                }}
            >
                Reset Filters
            </Button>
        </aside>
    );
}

export default FilterSidebar;
