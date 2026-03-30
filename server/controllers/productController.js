const supabase = require('../config/supabase');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
    try {
        const { search, category, minPrice, maxPrice, verified } = req.query;

        if (process.env.USE_MOCK_DB === 'true') {
            console.log('Using Mock Products');
            let mockProducts = [
                {
                    _id: 'mock-1',
                    name: 'Premium Safety Helmet',
                    category: 'Safety',
                    price: 45,
                    description: 'High durability safety helmet for construction sites.',
                    images: [],
                    dealer_id: 'mock-dealer',
                    serial_number: 'SN-12345',
                    created_at: new Date(),
                    verification_status: 'verified',
                    seller: 'SafeWork Ltd',
                    location: 'Manhattan',
                    rating: 4.5,
                    reviews: 67
                }
            ];
            return res.json(mockProducts);
        }

        let query = supabase.from('products').select('*').order('created_at', { ascending: false });

        if (search) {
            query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%,category.ilike.%${search}%`);
        }

        if (category && category !== 'All') {
            query = query.eq('category', category);
        }

        if (minPrice) {
            query = query.gte('price', Number(minPrice));
        }

        if (maxPrice) {
            query = query.lte('price', Number(maxPrice));
        }

        if (verified === 'true') {
            query = query.eq('verification_status', 'verified');
        }

        const { data: products, error } = await query;

        if (error) throw error;
        
        const mappedProducts = products.map(p => ({ ...p, _id: p.id }));
        res.json(mappedProducts);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = async (req, res) => {
    try {
        if (process.env.USE_MOCK_DB === 'true') {
            return res.json({
                _id: req.params.id,
                name: 'Mock Product ' + req.params.id,
                category: 'Tools',
                price: 99,
                description: 'This is a mock product detail view.',
                images: [],
                dealer_id: 'mock-dealer',
                serial_number: 'MOCK-DETAIL',
                created_at: new Date(),
                verification_status: 'verified'
            });
        }

        const { data: product, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', req.params.id)
            .maybeSingle();

        if (error || !product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        res.json({ ...product, _id: product.id });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Create a new product listing
// @route   POST /api/products
// @access  Private (Dealer only)
exports.createProduct = async (req, res) => {
    try {
        const { name, category, serial_number, description, price, blockchain_hash } = req.body;

        let productImages = [];
        if (req.file && req.file.path) {
            productImages.push(req.file.path);
        }

        if (process.env.USE_MOCK_DB === 'true') {
            console.log('Using Mock Create Product');
            return res.json({
                _id: 'mock-' + Date.now(),
                dealer_id: req.user.id,
                name,
                category,
                serial_number,
                description,
                price: Number(price),
                images: productImages,
                blockchain_hash,
                created_at: new Date(),
                verification_status: 'pending'
            });
        }

        const { data: product, error } = await supabase
            .from('products')
            .insert([{
                dealer_id: req.user.id,
                name,
                category,
                serial_number,
                description,
                price,
                images: productImages,
                blockchain_hash
            }])
            .select()
            .single();

        if (error) throw error;
        
        res.json({ ...product, _id: product.id });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error: ' + err.message);
    }
};

// @desc    Add a review to a product
// @route   POST /api/products/:id/reviews
// @access  Private
exports.addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        if (process.env.USE_MOCK_DB === 'true') {
            console.log('Using Mock Add Review');
            return res.json({
                _id: 'mock-review-' + Date.now(),
                user: { _id: req.user.id, name: 'Mock User' },
                product: req.params.id,
                rating,
                comment,
                created_at: new Date()
            });
        }

        // Check if product exists first
        const { data: product } = await supabase.from('products').select('id').eq('id', req.params.id).maybeSingle();
        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        const { data: newReview, error } = await supabase
            .from('reviews')
            .insert([{
                user_id: req.user.id,
                product_id: req.params.id,
                rating,
                comment
            }])
            .select(`*, user:user_id (name)`)
            .single();

        if (error) throw error;

        res.json({ ...newReview, _id: newReview.id });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get reviews for a product
// @route   GET /api/products/:id/reviews
// @access  Public
exports.getReviews = async (req, res) => {
    try {
        if (process.env.USE_MOCK_DB === 'true') {
            return res.json([{
                _id: 'mock-review-1',
                user: { _id: 'mock-user-1', name: 'Alice Builder' },
                rating: 5,
                comment: 'Excellent quality, very sturdy!',
                created_at: new Date(Date.now() - 86400000)
            }]);
        }

        const { data: reviews, error } = await supabase
            .from('reviews')
            .select(`*, user:user_id (id, name)`)
            .eq('product_id', req.params.id)
            .order('created_at', { ascending: false });

        if (error) throw error;

        // format user correctly
        const mappedReviews = reviews.map(r => ({
            ...r,
            _id: r.id,
            user: { _id: r.user.id, name: r.user.name }
        }));
        
        res.json(mappedReviews);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
