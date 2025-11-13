import React, { useEffect, useState } from 'react'
import { AutoSizer, InfiniteLoader, List, WindowScroller } from 'react-virtualized'
import { axiosInstance } from './axios/axios';

const handleRedirectToRepository = repositoryUrl => {
    window.open(repositoryUrl, "_blank");
}

const fetchRepositories = async (page) => {
  try {

    const { data } = await axiosInstance.get(`&page=${page}`);
    return data.items;

  } catch (error) {

    console.log(error);
    throw new Error("Error while fetching repositories from the Github API!");
    
  }
}

const Row = ({ style, repository }) => {
  return (
    <div
      className='w-full flex justify-center items-center border-b-2 cursor-pointer hover:bg-gray-500 transition-all'
      style={style}
      onClick={() => handleRedirectToRepository(repository.html_url)}
    >
      <span className='px-4'>{repository.full_name}</span>
      <span>(
        <span role='img' aria-label='star emoji'>⭐</span>
        {repository.stargazers_count})
      </span>
  </div>
  )
}

const App = () => {

  const [pageCount, setPageCount] = useState(1);
  const [repositories, setRepositories] = useState([]);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);
  
  useEffect(() => {
    (async () => {
      const repositories = await fetchRepositories(1);

      setRepositories(repositories);
      setPageCount(prev => prev + 1);
    })()
  }, [])

  const rowRenderer = ({
    key,     // Unique key within array of rows
    index,   // Index of row within collection
    style    // Style object to be applied to row (to position it)
  }) => {
    console.log(index);
    
    return (
      <Row
        key={key}
        index={index}
        style={style}
        repository={repositories[index]}
      />
    )
  }

  function isRowLoaded({ index }) {
    return !!repositories[index];
  }

  const handleNewPageLoad = async() => {
    setIsNextPageLoading(true);

    const repositories = await fetchRepositories(pageCount);

    setPageCount(prevCount => prevCount + 1);
    setRepositories(prev => ([...prev, ...repositories]));

    setIsNextPageLoading(false);
    return;
  }

  const loadMoreRows = isNextPageLoading ? () => {} : handleNewPageLoad;


  return (
    <div className='w-full h-full flex flex-col items-center justify-center flex-wrap my-10'>

      <div className='w-4/5 space-y-3'>
        <h1 className='text-3xl font-semibold text-center'>React-virtualized-infinite-scroll-demo</h1>
        <p className='text-base text-justify'>
          This is a simple showcase of performant infinite-scroll experience
          using react-virtualized. This example handles infinite-scroll based on
          window scroll position, which gives us the ability to create
          "newsfeed-like" infinite-scroll layouts. In this example, as the user
          scrolls, we fetch data about trending repositories from the GitHub
          API.
        </p>
      </div>

      {!repositories.length && <span className='text-center font-semibold text-blue-500 animate-pulse transition-all duration-50'>Loading initial repositories...</span>}

      <div className='w-4/5'>
        <AutoSizer disableHeight={true}>
          {
            ({ width }) => (
              <WindowScroller>
                {
                  ({ height, isScrolling, onChildScroll, scrollTop }) => (
                    <InfiniteLoader
                      isRowLoaded={isRowLoaded}
                      loadMoreRows={loadMoreRows}
                      rowCount={1000}
                    >
                      {
                        ({ onRowsRendered, registerChild }) => (
                          <List 
                            autoHeight
                            onRowsRendered={onRowsRendered}
                            ref={registerChild}
                            height={height}
                            isScrolling={isScrolling}
                            onScroll={onChildScroll}
                            rowCount={repositories.length}
                            rowHeight={42}
                            rowRenderer={rowRenderer}
                            scrollTop={scrollTop}
                            width={width}
                          />
                        )
                      }
                    </InfiniteLoader>
                  )
                }
              </WindowScroller>
            )
          }
        </AutoSizer>
        {
          isNextPageLoading && <span className='block mx-auto mt-8 w-20 h-20 border-y-4 border-blue-500 rounded-full animate-spin transition-all duration-200'></span>
        }
      </div>
    </div>
  )
}

export default App;