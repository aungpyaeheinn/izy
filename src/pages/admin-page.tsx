import { useCallback, useEffect, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { ArrowUpRight, LogOut, Plus, Trash2, Upload, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { deleteProduct, fetchAdminProducts, saveProduct, type ProductInput } from '../data/product-service'
import { isProductGender, productGenders, type Product, type ProductGender } from '../data/products'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const categories: Product['category'][] = ['TOPS', 'OUTERWEAR', 'BOTTOMS', 'ACCESSORIES']

type ProductForm = {
  id: string
  name: string
  category: Product['category']
  gender: ProductGender
  price: string
  compareAt: string
  color: string
  colors: string
  sizes: string
  description: string
  stock: string
  label: string
  images: string[]
  isActive: boolean
}

const emptyForm = (): ProductForm => ({
  id: '',
  name: '',
  category: 'TOPS',
  gender: 'UNISEX',
  price: '',
  compareAt: '',
  color: '',
  colors: '',
  sizes: '',
  description: '',
  stock: '0',
  label: '',
  images: [],
  isActive: true,
})

function formFromProduct(product: Product & { isActive: boolean }): ProductForm {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    gender: product.gender,
    price: String(product.price),
    compareAt: product.compareAt === undefined ? '' : String(product.compareAt),
    color: product.color,
    colors: product.colors.join(', '),
    sizes: product.sizes.join(', '),
    description: product.description,
    stock: String(product.stock ?? 0),
    label: product.label ?? '',
    images: product.images,
    isActive: product.isActive,
  }
}

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [products, setProducts] = useState<(Product & { isActive: boolean })[]>([])
  const [form, setForm] = useState<ProductForm | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) {
      setCheckingSession(false)
      return
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setCheckingSession(false)
    })
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (sessionError) setError(sessionError.message)
      setSession(data.session)
      setCheckingSession(false)
    })
    return () => subscription.unsubscribe()
  }, [])

  const loadProducts = useCallback(async () => {
    setLoadingProducts(true)
    setError('')
    try {
      setProducts(await fetchAdminProducts())
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to load products.')
    } finally {
      setLoadingProducts(false)
    }
  }, [])

  useEffect(() => {
    if (session) void loadProducts()
  }, [session, loadProducts])

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return
    setError('')
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })
    if (signInError) setError(signInError.message)
  }

  const submitProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form) return
    if (form.images.length + files.length === 0) {
      setError('Add at least one product photo before saving.')
      return
    }
    setSaving(true)
    setError('')
    setMessage('')
    const input: ProductInput = {
      id: form.id,
      name: form.name.trim(),
      category: form.category,
      gender: form.gender,
      price: Number(form.price),
      ...(form.compareAt ? { compareAt: Number(form.compareAt) } : {}),
      image: form.images[0] ?? '',
      images: form.images,
      color: form.color.trim(),
      colors: form.colors.split(',').map(value => value.trim()).filter(Boolean),
      sizes: form.sizes.split(',').map(value => value.trim()).filter(Boolean),
      description: form.description.trim(),
      stock: Number(form.stock),
      ...(form.label.trim() ? { label: form.label.trim() } : {}),
      isActive: form.isActive,
    }
    try {
      await saveProduct(input, files)
      setMessage(form.id ? 'PRODUCT UPDATED.' : 'PRODUCT ADDED.')
      setForm(null)
      setFiles([])
      await loadProducts()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to save product.')
    } finally {
      setSaving(false)
    }
  }

  const removeProduct = async (product: Product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return
    setError('')
    setMessage('')
    try {
      await deleteProduct(product.id)
      setMessage('PRODUCT DELETED.')
      await loadProducts()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to delete product.')
    }
  }

  if (!isSupabaseConfigured) {
    return <main className="admin-page section-shell"><span className="section-index font-mono tiny">IZY / STORE MANAGEMENT</span><h1>ADMIN<br />SETUP.</h1><section className="admin-panel"><h2>CONNECT SUPABASE FIRST.</h2><p>Add your Supabase project URL and publishable anon key to a local <code>.env.local</code> file. Follow the setup steps in the README, then restart the dev server.</p><Link className="text-link" to="/shop">BACK TO THE STORE <ArrowUpRight size={16} /></Link></section></main>
  }

  if (checkingSession) return <main className="admin-page section-shell"><p className="catalog-message">CHECKING ADMIN SESSION...</p></main>

  if (!session) {
    return <main className="admin-page section-shell">
      <span className="section-index font-mono tiny">IZY / STORE MANAGEMENT</span>
      <h1>ADMIN<br />ACCESS.</h1>
      <form className="admin-panel admin-form" onSubmit={event => void signIn(event)}>
        <h2>SIGN IN</h2>
        <label>EMAIL ADDRESS<input type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} /></label>
        <label>PASSWORD<input type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} /></label>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <button className="button button-dark">SIGN IN <ArrowUpRight size={16} /></button>
      </form>
    </main>
  }

  return <main className="admin-page section-shell">
    <div className="admin-heading">
      <div><span className="section-index font-mono tiny">IZY / STORE MANAGEMENT</span><h1>PRODUCTS.</h1></div>
      <button className="button button-dark" onClick={() => { setForm(emptyForm()); setFiles([]); setError(''); setMessage('') }}><Plus size={16} /> ADD PRODUCT</button>
    </div>
    <div className="admin-toolbar"><span className="font-mono tiny">{session.user.email}</span><button className="back-link font-mono tiny" onClick={() => void supabase?.auth.signOut()}><LogOut size={14} /> SIGN OUT</button></div>
    {error && <p className="admin-error" role="alert">{error}</p>}
    {message && <p className="admin-success" role="status">{message}</p>}

    {form && <form className="admin-panel admin-form product-editor" onSubmit={event => void submitProduct(event)}>
      <div className="admin-form-heading"><h2>{form.id ? 'EDIT PRODUCT' : 'NEW PRODUCT'}</h2><button className="icon-button" type="button" aria-label="Close editor" onClick={() => { setForm(null); setFiles([]) }}><X size={18} /></button></div>
      <div className="admin-form-grid">
        <label>PRODUCT NAME<input required value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
        <label>CATEGORY<select value={form.category} onChange={event => setForm({ ...form, category: event.target.value as Product['category'] })}>{categories.map(category => <option key={category}>{category}</option>)}</select></label>
        <label>GENDER<select value={form.gender} onChange={event => { if (isProductGender(event.target.value)) setForm({ ...form, gender: event.target.value }) }}>{productGenders.map(gender => <option key={gender} value={gender}>{gender}</option>)}</select></label>
        <label>PRICE (MMK)<input type="number" min="0" step="1" required value={form.price} onChange={event => setForm({ ...form, price: event.target.value })} /></label>
        <label>COMPARE-AT PRICE<input type="number" min="0" step="1" value={form.compareAt} onChange={event => setForm({ ...form, compareAt: event.target.value })} /></label>
        <label>DISPLAY COLOUR<input required value={form.color} onChange={event => setForm({ ...form, color: event.target.value })} /></label>
        <label>AVAILABLE COLOURS<input required placeholder="Black, Bone" value={form.colors} onChange={event => setForm({ ...form, colors: event.target.value })} /></label>
        <label>SIZES<input required placeholder="S, M, L, XL" value={form.sizes} onChange={event => setForm({ ...form, sizes: event.target.value })} /></label>
        <label>STOCK<input type="number" min="0" step="1" required value={form.stock} onChange={event => setForm({ ...form, stock: event.target.value })} /></label>
        <label className="admin-span">DESCRIPTION<textarea required rows={4} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} /></label>
        <label>LABEL (OPTIONAL)<input placeholder="NEW DROP" value={form.label} onChange={event => setForm({ ...form, label: event.target.value })} /></label>
        <label className="admin-active"><input type="checkbox" checked={form.isActive} onChange={event => setForm({ ...form, isActive: event.target.checked })} /> PUBLISHED TO STORE</label>
        <label className="admin-span admin-upload"><span>PRODUCT PHOTOS</span><span className="admin-photo-list">{form.images.map(image => <span className="admin-photo" key={image}><img src={image} alt="" /><button type="button" aria-label="Remove photo" onClick={() => setForm({ ...form, images: form.images.filter(item => item !== image) })}><X size={13} /></button></span>)}</span><span className="admin-file-input"><Upload size={15} /> CHOOSE PHOTOS<input type="file" accept="image/*" multiple onChange={event => setFiles(Array.from(event.target.files ?? []))} /></span>{files.length > 0 && <small>{files.map(file => file.name).join(', ')}</small>}</label>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <button className="button button-acid" disabled={saving}>{saving ? 'SAVING...' : 'SAVE PRODUCT'} <ArrowUpRight size={16} /></button>
    </form>}

    {loadingProducts ? <p className="catalog-message">LOADING PRODUCTS...</p> : products.length ? <div className="admin-product-list">{products.map(product => <article className="admin-product-row" key={product.id}>
      <img src={product.image} alt="" />
      <div className="admin-product-name"><strong>{product.name}</strong><span className="font-mono tiny muted">{product.category} / {product.color} / {product.stock ?? 0} IN STOCK</span></div>
      <span className={`admin-status ${product.isActive ? 'published' : ''}`}>{product.isActive ? 'PUBLISHED' : 'HIDDEN'}</span>
      <strong className="font-mono tiny">MMK {product.price.toLocaleString('en-US')}</strong>
      <button className="admin-icon-button" aria-label={`Edit ${product.name}`} onClick={() => { setForm(formFromProduct(product)); setFiles([]); setError('') }}>EDIT</button>
      <button className="admin-icon-button danger" aria-label={`Delete ${product.name}`} onClick={() => void removeProduct(product)}><Trash2 size={15} /></button>
    </article>)}</div> : <section className="admin-panel"><h2>NO PRODUCTS YET.</h2><p>Add your first product to publish it on the store.</p></section>}
  </main>
}
