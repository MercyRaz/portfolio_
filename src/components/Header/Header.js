import Link from 'next/link';
import React from 'react';
import { AiFillGithub, AiFillInstagram, AiFillLinkedin } from 'react-icons/ai';
import { DiCssdeck } from 'react-icons/di';
import Projects from '../Projects/Projects';


import { Container, Div1, Div2, Div3, NavLink, SocialIcons, Span } from './HeaderStyles';

const Header = () =>  (
<Container>
  <Div1>
    <Link legacyBehavior href={"/"}>
    <a id="link" style={{ display: 'flex', alignItems: 'center', color: 'white', marginBottom: "20px" }}>
    <DiCssdeck size='3rem' /> <Span>MercyRaz</Span>
    </a>
    </Link>
  </Div1>

  <Div2>
    <li>
    <Link  href="#projects"></Link>
      <NavLink >Projects</NavLink>
    </li>

    <li>
    <Link  href="#tech"></Link>
      <NavLink>Technologies</NavLink>
    </li>

    <li>
    <Link  href="#about"></Link>
      <NavLink>About</NavLink>
    </li>
  
  </Div2>
  <Div3>
    <SocialIcons href="https://github.com/MercyRaz">
      <AiFillGithub size="3rem"/>
    </SocialIcons>

    <SocialIcons href="https://www.linkedin.com/in/mercy-mudanya-a598a3188">
      <AiFillLinkedin size="3rem"/>
    </SocialIcons>

    <SocialIcons href="https://instagram.com/mercy_raz.m?igshid=NzZlODBkYWE4Ng%3D%3D&utm_source=qr">
      <AiFillInstagram size="3rem"/>
    </SocialIcons>
  </Div3>
</Container>
);

export default Header;
