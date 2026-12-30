import '../styles/Main.css'

interface MainProps 
{
  children: React.ReactNode;
}

export const Main: React.FC<MainProps> = ({ children }) => {
  return (
    <>
        <div className='parallax-background'>
            <div className='layer-1'/>
            <div className='layer-2'/>
            <div className='layer-3'/>
            <div className='layer-4'/>
            <div className='layer-5'/>

            <div className='children'>
                {children}
            </div>
        </div>
    </>
  )
}

export default Main