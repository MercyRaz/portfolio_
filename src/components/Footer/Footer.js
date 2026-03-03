import React from 'react';
import { AiFillGithub, AiFillInstagram, AiFillLinkedin } from 'react-icons/ai';

import { SocialIcons } from '../Header/HeaderStyles';
import { CompanyContainer, FooterWrapper, LinkColumn, LinkItem, LinkList, LinkTitle, Slogan, SocialContainer, SocialIconsContainer } from './FooterStyles';

const Footer = () => {
  return (
   <FooterWrapper>
    <LinkList>
      <LinkColumn>
        <LinkTitle>Call</LinkTitle>
        <LinkItem href='tel: +39-320-459-4881'>+39-320-459-4881</LinkItem>
      </LinkColumn>
      <LinkColumn>
        <LinkTitle>Email</LinkTitle>
        <LinkItem href='mailto: mercyrazoah@gmail.com'>mercyrazoah@gmail.com</LinkItem>
      </LinkColumn>
    </LinkList>
    <SocialIconsContainer>
      <CompanyContainer>
        <Slogan>Making ideas come to reality, a project at a time.</Slogan>
      </CompanyContainer>
      <SocialContainer>
        <SocialIcons href="https://github.com/MercyRaz">
         <AiFillGithub size="3rem"/>
        </SocialIcons>

        <SocialIcons href="https://www.linkedin.com/in/mercy-mudanya-a598a3188">
         <AiFillLinkedin size="3rem"/>
        </SocialIcons>

        <SocialIcons href="https://instagram.com/mercy_raz.m?igshid=NzZlODBkYWE4Ng%3D%3D&utm_source=qr">
         <AiFillInstagram size="3rem"/>
        </SocialIcons>
      </SocialContainer>
    </SocialIconsContainer>  
   </FooterWrapper>
  );
};

export default Footer;
