import { Fragment } from 'react'
import { CDNImage } from '@/components/ui/CDNImage'
import { GalleryLightboxItem, GalleryLightboxWrapper } from '@/components/ui/GalleryLightbox'
import { Col, Grid } from '@/components/ui/Layout'
import { Prose } from '@/components/ui/Prose'
import { Quote } from '@/components/ui/Quote'
import type { GalleryMember } from '@/data/galleries'

function renderMultilineText(text: string) {
  const lines = text.split('\n')
  if (lines.length === 1) {
    return text
  }

  return lines.map((line, index) => (
    <Fragment key={index}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ))
}

interface MemberGalleryProps {
  member: GalleryMember
}

export function MemberGallery({ member }: MemberGalleryProps) {
  const artworkLgSpan = member.artworks.length === 4 ? 3 : 4

  return (
    <>
      <GalleryLightboxWrapper>
        <Grid contained={false}>
          {member.artworks.map((artwork) => (
            <Col key={artwork.preview} lg={artworkLgSpan}>
              <GalleryLightboxItem
                localPreview={artwork.preview}
                localFull={artwork.full}
                alt={artwork.alt}
                title={artwork.title}
                width={artwork.width}
                height={artwork.height}
              />
              {artwork.captions && artwork.captions.length > 0 && (
                <Prose className="text-sm">
                  {artwork.captions.map((caption, index) => (
                    <p key={index}>{caption}</p>
                  ))}
                </Prose>
              )}
            </Col>
          ))}
        </Grid>
      </GalleryLightboxWrapper>

      <Grid contained={false} className="mt-16">
        <Col lg={member.portrait ? 8 : 12} md={12} sm={12}>
          <Prose className="text-sm">
            {member.bioBlocks.map((block, index) => {
              if (block.type === 'lead') {
                return (
                  <p key={index}>
                    <strong>{renderMultilineText(block.text)}</strong>
                  </p>
                )
              }
              if (block.type === 'quote') {
                return <Quote key={index}>{renderMultilineText(block.text)}</Quote>
              }
              return <p key={index}>{renderMultilineText(block.text)}</p>
            })}

            {member.workshopsLink && (
              <p>
                <a href={member.workshopsLink.href}>
                  <strong>{member.workshopsLink.label}</strong>
                </a>
              </p>
            )}

            {member.address && <p>{renderMultilineText(member.address)}</p>}

            {member.links && member.links.length > 0 && (
              <p>
                {member.links.map((link, index) => (
                  <Fragment key={`${link.label}-${link.text}-${index}`}>
                    {index > 0 && <br />}
                    {link.label ? `${link.label}: ` : null}
                    {link.href ? (
                      <a
                        className="text-primary hover:underline"
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                      >
                        {link.text}
                      </a>
                    ) : (
                      link.text
                    )}
                  </Fragment>
                ))}
              </p>
            )}
          </Prose>
        </Col>

        {member.portrait && (
          <Col lg={4} md={12} sm={12}>
            <CDNImage
              srcPath={member.portrait.srcPath}
              alt={member.portrait.alt}
              width={member.portrait.width}
              height={member.portrait.height}
              className="h-auto w-full max-w-xs object-contain"
            />
          </Col>
        )}
      </Grid>
    </>
  )
}
