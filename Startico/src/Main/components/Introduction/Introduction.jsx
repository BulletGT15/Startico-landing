import './Introduction.scss';

function Introduction() {

  return (
    <>
    <section className='Introduction'>
        <video className='video-introduction' controls poster='src/Main/components/Introduction/assets/preview-ad.svg'>
            <source src="src/Main/components/Introduction/assets/video-ad.mp4" type="video/mp4"/>
        </video>
    </section>
    </>
  )
}

export default Introduction