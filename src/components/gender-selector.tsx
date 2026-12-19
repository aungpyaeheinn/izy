import { useSearchParams } from 'react-router-dom'
import { isProductGender, productGenders } from '../data/products'

export function GenderSelector() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedGender = searchParams.get('gender')
  const selectedGender = isProductGender(requestedGender) ? requestedGender : 'UNISEX'

  const selectGender = (gender: typeof productGenders[number]) => {
    if (gender === selectedGender) return
    setSearchParams(current => {
      const next = new URLSearchParams(current)
      if (gender === 'UNISEX') next.delete('gender')
      else next.set('gender', gender)
      return next
    })
  }

  return <div className="gender-selector" role="group" aria-label="Filter products by gender">
    {productGenders.map((gender, index) => <span className="gender-selector-option" key={gender}>
      {index > 0 && <span aria-hidden="true">/</span>}
      <button type="button" aria-pressed={selectedGender === gender} onClick={() => selectGender(gender)}>{gender}</button>
    </span>)}
    <p>UNISEX SHOWS ALL PRODUCTS</p>
  </div>
}
