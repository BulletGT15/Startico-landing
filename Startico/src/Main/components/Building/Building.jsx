import './Building.scss';

function Building() {

  return (
    <>
    <section className='Building'>
        <div className='container-building'>
            <div className='container-building-inside'>
                <p>Building your very own Startup has never been simpler</p>
                <p>Aenean dui justo, tempus sed odio ut, convallis accumsan nunc. Phasellus mauris sem, porta eu turpis vel, maximus condimentum turpis.</p>
                <div>
                    <img src="/src/Main/components/Building/images/better-result.svg" alt="Better result"/>
                    <p>Better results</p>
                    <p>Vestibulum posuere odio id purus maximus, vel condimentum nunc tincidunt. Duis sit amet vulputa.</p>
                </div>
                <div>
                    <img src="/src/Main/components/Building/images/less-paper-work.svg" alt="Less paper work"/>
                    <p>Less paper work</p>
                    <p>Duis convallis eros eu dolor posuere, sit amet mollis turpis elementum. Aliquam ut sapien enim.</p>
                </div>
                <div>
                    <img src="/src/Main/components/Building/images/More-profit.svg" alt="More profit"/>
                    <p>More profit</p>
                    <p>Donec tincidunt est pellentesque, ullamcorper quam sed, aliquam eros. Proin finibus luctus nisi.</p>
                </div>
                <div>
                    <button>Get started</button>
                    <button>Try for free &gt;</button>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Building