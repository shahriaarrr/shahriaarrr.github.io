import Link from "next/link";
import { FaGithub, FaLinkedin, FaYoutube, FaTelegramPlane } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const socials = [
    {
        label: "GitHub",
        icon: <FaGithub />,
        path: 'https://github.com/shahriaarrr'
    },
    {
        label: "LinkedIn",
        icon: <FaLinkedin />,
        path: 'https://www.linkedin.com/in/shahriaarrr/'
    },
    {
        label: "YouTube",
        icon: <FaYoutube />,
        path: 'https://www.youtube.com/@shahriaarrr'
    },
    {
        label: "Telegram",
        icon: <FaTelegramPlane />,
        path: 'https://t.me/shahriaarrr12'
    },
    {
        label: "X",
        icon: <BsTwitterX />,
        path: 'https://twitter.com/shahriaarrr'
    },
]

const Social = ({containerStyles, iconStyles}) => {
  return (
    <div className={containerStyles}>
        {socials.map((item, index) => {
            return (
                <Link
                    key={item.label}
                    href={item.path}
                    className={iconStyles}
                    aria-label={item.label}
                    target="_blank"
                    rel="noreferrer"
                >
                    {item.icon}
                </Link>
            )
        })}
    </div>
  )
}

export default Social