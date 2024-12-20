import siteMetadata from 'content/siteMetadata';
import Link from 'next/link';
import { AiFillLinkedin } from 'react-icons/ai';
import { FaGithub } from 'react-icons/fa';
import SectionContainer from './SectionContainer';
import ScrambleText from '@/components/ScrambleText';

export default function Footer() {
  return (
    <SectionContainer>
      <footer>
        <div className="mb-0 flex flex-col justify-start space-y-1.5 space-x-0 py-10 text-gray-500 dark:text-gray-400">
          <div className="flex flex-col items-center space-y-2 text-sm sm:flex-row sm:justify-between sm:text-base">
            {/* Site title, copyright, and social links in one line */}
            <ul className="flex space-x-2 w-full justify-center sm:justify-between items-center">
              <li>{`© ${new Date().getFullYear()}`}</li>
              <li>{` • `}</li>
              <li>
                <Link href="/">
                  <ScrambleText>{siteMetadata.title}</ScrambleText>
                </Link>
              </li>
              {/* Credits in the same row, centered */}
              <li className="flex-1 text-center">
                Credits to{' '}
                <a
                  href="https://github.com/Evavic44/"
                  target="_blank"
                  rel="noreferrer"
                  className="horizontal-underline"
                >
                  <ScrambleText>Evavic44</ScrambleText>
                </a>
              </li>
              {/* Social Media Links */}
              <li>
                <a
                  href={siteMetadata.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="linkedin"
                >
                  <AiFillLinkedin className="sm:text-lg" />
                </a>
              </li>
              <li>
                <a href={siteMetadata.github} target="_blank" rel="noreferrer" aria-label="github">
                  <FaGithub className="sm:text-lg" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </SectionContainer>
  );
}
