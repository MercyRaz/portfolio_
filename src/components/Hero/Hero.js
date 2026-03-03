import React from 'react';

import { Section, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import Button from '../../styles/GlobalComponents/Button';
import { LeftSection } from './HeroStyles';

const Hero = () => (
  <Section row nopadding>
  <LeftSection>
    <SectionTitle main center>
    Hi, my name is <br/>
    Mercy Mudanya.
    </SectionTitle>
    <SectionText>
    I am a Full Stack Web Developer. HTML, CSS, Javascript, Node, React, PostgreSQL, Web3 and DApps. 
    </SectionText>
    <Button onClick={() => window.location = "/Projects"} >Learn More</Button>
  </LeftSection>

  </Section>
);

export default Hero;