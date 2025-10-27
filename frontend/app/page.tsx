import dynamic from 'next/dynamic'

const CipherStudio = dynamic(() => import('./components/CipherStudio'), {
  ssr: false,
})

export default function Home() {
  return <CipherStudio />
}

