import * as React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import IconButton from '@mui/material/IconButton';
import StarBorderIcon from '@mui/icons-material/StarBorder';

function srcset(image, width, height, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${width * cols}&h=${height * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${width * cols}&h=${
      height * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

export default function CustomImageList() {
  return (
    <ImageList
      sx={{
        width: 800,
        height: 530,
        borderRadius: '15px',
        // Promote the list into its own layer in Chrome. This costs memory, but helps keeping high FPS.
        transform: 'translateZ(0)',
      }}
      rowHeight={200}
      gap={1}
    >
      {itemData.map(item => {
        const cols = item.featured ? 2 : 1;
        const rows = item.featured ? 2 : 1;

        return (
          <ImageListItem key={item.img} cols={cols} rows={rows}>
            <img
              {...srcset(item.img, 250, 200, rows, cols)}
              alt={item.title}
              loading="lazy"
            />
            <ImageListItemBar
              sx={{
                background:
                  'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, ' +
                  'rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
              }}
              title={item.title}
              position="top"
              actionIcon={
                <IconButton
                  sx={{ color: 'white' }}
                  aria-label={`star ${item.title}`}
                >
                  <StarBorderIcon />
                </IconButton>
              }
              actionPosition="left"
            />
          </ImageListItem>
        );
      })}
    </ImageList>
  );
}

const itemData = [
  {
    img: '/images/rooms.jpg',
    title: 'Room',
    author: '@bkristastucchio',
    featured: true,
  },
  {
    img: '/images/rooms2.jpg',
    title: 'Room',
    author: '@rollelflex_graphy726',
  },
  {
    img: '/images/rooms3.jpg',
    title: 'Room',
    author: '@hjrc33',
  },

  {
    img: '/images/resturant.webp',
    title: 'Restaurant',
    author: '@helloimnik',
  },
  {
    img: '/images/resturant view.jpg',
    title: 'Restaurant',
    author: '@nolanissac',
  },
  {
    img: '/images/labi.jpg',
    title: 'Lobby',
    author: '@arwinneil',
    featured: true,
  },
  {
    img: '/images/labi2.jpg',
    title: 'Lobby',
    author: '@tjdragotta',
  },
  {
    img: '/images/pool2.jpg',
    title: 'Pool',
    author: '@katie_wasserman',
  },

  {
    img: '/images/Pool.jpg',
    title: 'Pool',
    author: '@southside_customs',
  },
  {
    img: '/images/2.jpg',
    title: '',
    author: '@peterlaster',
  },
];
